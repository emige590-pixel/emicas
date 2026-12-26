const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { hashPasswordLocal } = require('./auth');

function detectSupabaseKeyRole(key) {
  const clean = String(key || '').trim();
  if (!clean) return 'missing';
  if (clean.startsWith('sb_secret_')) return 'service_role';
  if (clean.startsWith('sb_publishable_')) return 'anon';
  const parts = clean.split('.');
  if (parts.length === 3) {
    try {
      let pad = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      while (pad.length % 4 !== 0) pad += '=';
      const payload = JSON.parse(Buffer.from(pad, 'base64').toString('utf8'));
      if (payload?.role) return String(payload.role);
    } catch {
      // ignore
    }
  }
  return 'unknown';
}

function normalizeSupabaseUrl(rawUrl) {
  let u = String(rawUrl || '').trim().replace(/^['"]|['"]$/g, '').replace(/\/+$/, '');
  if (!u || u.includes('SEU-PROJETO')) return '';
  // Caso o usuário cole o link do painel supabase.com/dashboard/project/xxxx/...
  const dashMatch = u.match(/supabase\.com\/dashboard\/project\/([a-z0-9-]+)/i);
  if (dashMatch && dashMatch[1]) {
    return `https://${dashMatch[1]}.supabase.co`;
  }
  // Caso o usuário tenha colado string postgresql://...@db.xxxx.supabase.co:5432/postgres
  const pgMatch = u.match(/@db\.([a-z0-9-]+)\.supabase\.co/i) || u.match(/postgres\.([a-z0-9-]+)[:@]/i);
  if (pgMatch && pgMatch[1]) {
    return `https://${pgMatch[1]}.supabase.co`;
  }
  // Caso tenha colado apenas o ID puro de 20 letras do projeto (ex: abcdefghijklmnopqrst)
  if (/^[a-z0-9]{16,24}$/i.test(u)) {
    return `https://${u.toLowerCase()}.supabase.co`;
  }
  // Caso tenha colado apenas xxxx.supabase.co sem https://
  if (!/^https?:\/\//i.test(u) && u.includes('.supabase.co')) {
    u = `https://${u}`;
  }
  // Remove sufixos acidentais como /rest/v1
  u = u.replace(/\/rest\/v1$/i, '');
  return /^https?:\/\//i.test(u) ? u : '';
}

function getSupabaseConfig() {
  const envKeys = Object.keys(process.env || {});
  const detectedSupabaseEnvNames = envKeys.filter((k) => /supabase/i.test(k));

  let rawUrl =
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    '';

  if (!rawUrl) {
    const fuzzyUrlKey = detectedSupabaseEnvNames.find((k) => /url/i.test(k) && !/postgres|db_/i.test(k))
      || detectedSupabaseEnvNames.find((k) => /url/i.test(k));
    if (fuzzyUrlKey) rawUrl = process.env[fuzzyUrlKey] || '';
  }

  let rawKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_KEY ||
    process.env.SUPABASE_SERVICE_ROLE ||
    process.env.SUPABASE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    '';

  if (!rawKey) {
    const fuzzySecretKey = detectedSupabaseEnvNames.find((k) => /service|secret|role|key|token/i.test(k) && !/url/i.test(k));
    if (fuzzySecretKey) rawKey = process.env[fuzzySecretKey] || '';
  }

  const url = normalizeSupabaseUrl(rawUrl);
  const key = String(rawKey || '').trim().replace(/^['"]|['"]$/g, '');
  const keyRole = detectSupabaseKeyRole(key);
  const isConfigured = Boolean(url && key);
  const isVercel = Boolean(process.env.VERCEL || process.env.VERCEL_ENV);
  const vercelEnv = process.env.VERCEL_ENV || (isVercel ? 'production' : 'local');

  return {
    url,
    key,
    keyRole,
    hasUrl: Boolean(url),
    hasKey: Boolean(key),
    detectedSupabaseEnvNames,
    vercelEnv,
    isConfigured,
    isVercel
  };
}

async function sbRest(pathname, { method = 'GET', body = undefined, headers = {} } = {}) {
  const { url, key } = getSupabaseConfig();
  // Chaves novas do Supabase (sb_secret_... / sb_publishable_...) não são JWTs e devem ir apenas no header apikey
  const isJwtKey = key.split('.').length === 3;
  const res = await fetch(`${url}/rest/v1/${pathname}`, {
    method,
    headers: {
      apikey: key,
      ...(isJwtKey ? { Authorization: `Bearer ${key}` } : {}),
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...headers
    },
    body: body !== undefined ? JSON.stringify(body) : undefined
  });

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    let msg = (data && (data.message || data.error || data.hint)) || `Supabase HTTP ${res.status}`;
    if (data && data.code === '42501') {
      msg = 'Falta liberar permissão GRANT no SQL Editor do Supabase (veja o comando na aba Visão Geral).';
    }
    const err = new Error(msg);
    err.status = res.status;
    err.details = data;
    throw err;
  }
  return data;
}

async function sbRpc(fnName, args = {}) {
  return sbRest(`rpc/${fnName}`, { method: 'POST', body: args });
}

// ==================== LOCAL FALLBACK STORE (PARA TESTE LOCAL IMEDIATO ANTES DO .ENV) ====================
const LOCAL_DB_CANDIDATES = [
  path.join(__dirname, '..', 'data', 'local-db.json'),
  path.join(process.env.TEMP || '/tmp', 'naipe-local-db.json')
];

let memoryDb = null;
let memoryDbPath = '';
let memoryDbMtimeMs = 0;

function createSeedLocalDb() {
  const now = Date.now();
  const iso = (msAgo) => new Date(now - msAgo).toISOString();

  return {
    settings: {
      id: 1,
      platform_name: 'Naipe',
      fb_pixel_id: '',
      fb_access_token: '',
      fb_test_event_code: '',
      fb_events_enabled: {
        PageView: true,
        ViewContent: true,
        CompleteRegistration: true,
        InitiateCheckout: true,
        Purchase: true
      },
      pix_gateway_provider: 'propixbr',
      propix_client_id: 'live_0565b1a911378b67824b8df3523fe90e',
      propix_client_secret: 'sk_ec314a55c9151d874e8b98aec6371d3944da9c613125d99ea40e42f5123f1087',
      propix_base_url: 'https://api.propixbr.com',
      propix_auto_withdraw: false,
      pix_api_token: '',
      pix_webhook_secret: 'whsec_naipe_2026',
      zapi_instance_id: '01A2B379D88A7AA1952BBB321CE642DA',
      zapi_token: '3F5F066E3C23EAA8E44FE284',
      zapi_client_token: '',
      min_deposit: 20.0,
      min_withdraw: 20.0,
      rollover_target: 10.0,
      house_fee_pct: 7.0,
      bot_win_rate_pct: 100.0,
      signup_bonus: 0.0,
      deposit_bonus_pct: 200.0,
      maintenance_mode: false,
      updated_at: iso(0)
    },
    admins: [
      {
        id: '00000000-0000-4000-8000-000000000001',
        name: 'Admin Geral',
        email: process.env.ADMIN_DEFAULT_EMAIL || 'admin@naipe.com.br',
        password_hash: hashPasswordLocal(process.env.ADMIN_DEFAULT_PASSWORD || 'admin123'),
        role: 'superadmin',
        last_login_at: null,
        created_at: iso(0)
      }
    ],
    // Painel 100% zerado: passa a contar somente acessos, cadastros, jogos, depósitos e saques reais
    users: [],
    deposits: [],
    withdrawals: [],
    matches: [],
    wallet_transactions: [],
    pixel_events_log: [],
    presence: createEmptyPresence()
  };
}

const ONLINE_TTL_MS = 28000;

function createEmptyPresence() {
  return {
    sessions_total: 0,
    unique_ids: [],
    counted_sessions: [],
    active: {}
  };
}

function sanitizePresence(raw) {
  const base = raw && typeof raw === 'object' ? raw : {};
  const now = Date.now();
  const activeIn = base.active && typeof base.active === 'object' ? base.active : {};
  const activeOut = {};
  for (const [vid, info] of Object.entries(activeIn)) {
    if (info && typeof info === 'object' && now - Number(info.lastSeenMs || 0) <= ONLINE_TTL_MS) {
      activeOut[vid] = info;
    }
  }
  return {
    sessions_total: Math.max(0, Number(base.sessions_total || 0)),
    unique_ids: Array.isArray(base.unique_ids) ? base.unique_ids.slice(-10000) : [],
    counted_sessions: Array.isArray(base.counted_sessions) ? base.counted_sessions.slice(-5000) : [],
    active: activeOut
  };
}

function stripInternalEventsMeta(fbEvents) {
  if (!fbEvents || typeof fbEvents !== 'object') {
    return {
      PageView: true,
      ViewContent: true,
      CompleteRegistration: true,
      InitiateCheckout: true,
      Purchase: true
    };
  }
  const copy = { ...fbEvents };
  delete copy._presence;
  delete copy._config;
  return copy;
}

function loadLocalDb() {
  for (const p of LOCAL_DB_CANDIDATES) {
    try {
      if (fs.existsSync(p)) {
        const stat = fs.statSync(p);
        if (memoryDb && memoryDbPath === p && stat.mtimeMs === memoryDbMtimeMs) {
          return memoryDb;
        }
        memoryDb = JSON.parse(fs.readFileSync(p, 'utf8'));
        memoryDbPath = p;
        memoryDbMtimeMs = stat.mtimeMs;
        return memoryDb;
      }
    } catch {
      // ignore
    }
  }
  if (memoryDb) return memoryDb;
  memoryDb = createSeedLocalDb();
  saveLocalDb();
  return memoryDb;
}

function saveLocalDb() {
  if (!memoryDb) return;
  const serialized = JSON.stringify(memoryDb, null, 2);
  for (const p of LOCAL_DB_CANDIDATES) {
    try {
      fs.mkdirSync(path.dirname(p), { recursive: true });
      const tmpPath = `${p}.tmp`;
      fs.writeFileSync(tmpPath, serialized, 'utf8');
      fs.renameSync(tmpPath, p);
      memoryDbPath = p;
      memoryDbMtimeMs = fs.statSync(p).mtimeMs;
      return;
    } catch {
      try {
        fs.writeFileSync(p, serialized, 'utf8');
        memoryDbPath = p;
        memoryDbMtimeMs = fs.statSync(p).mtimeMs;
        return;
      } catch {
        // try next path (e.g. /tmp on serverless)
      }
    }
  }
}

function stripHash(u) {
  if (!u) return null;
  const copy = { ...u };
  delete copy.password_hash;
  return copy;
}

function calculateDepositBonus(amount, settings = {}) {
  const num = Number(Number(amount || 0).toFixed(2));
  const minDep = Number(settings.min_deposit || 20);
  const pct = settings.deposit_bonus_pct !== undefined && settings.deposit_bonus_pct !== null
    ? Number(settings.deposit_bonus_pct)
    : 200;
  if (num < minDep || pct <= 0) return 0;
  return Number(((num * pct) / 100).toFixed(2));
}

// ==================== UNIFIED REPOSITORY METHODS ====================
const db = {
  getStorageMode() {
    return getSupabaseConfig().isConfigured ? 'supabase' : 'local_fallback';
  },

  getStorageStatus() {
    const cfg = getSupabaseConfig();
    if (cfg.isConfigured) {
      return {
        mode: 'supabase',
        key_role: cfg.keyRole,
        is_anon_key: cfg.keyRole === 'anon',
        is_ephemeral_vercel: false,
        is_permanent: cfg.keyRole !== 'anon',
        vercel_env: cfg.vercelEnv,
        has_url: cfg.hasUrl,
        has_key: cfg.hasKey,
        detected_env_names: cfg.detectedSupabaseEnvNames
      };
    }
    return {
      mode: 'local_fallback',
      key_role: 'none',
      is_anon_key: false,
      is_ephemeral_vercel: cfg.isVercel,
      is_permanent: !cfg.isVercel,
      vercel_env: cfg.vercelEnv,
      has_url: cfg.hasUrl,
      has_key: cfg.hasKey,
      detected_env_names: cfg.detectedSupabaseEnvNames
    };
  },

  async getSettings() {
    const defaults = createSeedLocalDb().settings;
    if (getSupabaseConfig().isConfigured) {
      const rows = await sbRest('app_settings?id=eq.1&select=*').catch(() => []);
      const row = rows?.[0] || {};
      const extraCfg = (row.fb_events_enabled && typeof row.fb_events_enabled === 'object' && row.fb_events_enabled._config) || {};
      return {
        ...defaults,
        ...extraCfg,
        ...row,
        deposit_bonus_pct: Number(row.deposit_bonus_pct ?? extraCfg.deposit_bonus_pct ?? defaults.deposit_bonus_pct),
        bot_win_rate_pct: Number(row.bot_win_rate_pct ?? extraCfg.bot_win_rate_pct ?? defaults.bot_win_rate_pct),
        fb_events_enabled: stripInternalEventsMeta(row.fb_events_enabled || defaults.fb_events_enabled),
        propix_client_id: row.propix_client_id || process.env.PROPIX_CLIENT_ID || defaults.propix_client_id,
        propix_client_secret: row.propix_client_secret || process.env.PROPIX_CLIENT_SECRET || defaults.propix_client_secret,
        propix_base_url: row.propix_base_url || process.env.PROPIX_BASE_URL || defaults.propix_base_url,
        zapi_instance_id: row.zapi_instance_id || process.env.ZAPI_CHANNEL_ID || process.env.ZAPI_INSTANCE_ID || defaults.zapi_instance_id,
        zapi_token: row.zapi_token || process.env.ZAPI_TOKEN || defaults.zapi_token,
        zapi_client_token: row.zapi_client_token || process.env.ZAPI_SECRET_KEY || process.env.ZAPI_CLIENT_TOKEN || defaults.zapi_client_token
      };
    }
    const localSettings = loadLocalDb().settings;
    return {
      ...defaults,
      ...localSettings,
      fb_events_enabled: stripInternalEventsMeta(localSettings.fb_events_enabled || defaults.fb_events_enabled),
      propix_client_id: localSettings.propix_client_id || process.env.PROPIX_CLIENT_ID || defaults.propix_client_id,
      propix_client_secret: localSettings.propix_client_secret || process.env.PROPIX_CLIENT_SECRET || defaults.propix_client_secret,
      propix_base_url: localSettings.propix_base_url || process.env.PROPIX_BASE_URL || defaults.propix_base_url,
      zapi_instance_id: localSettings.zapi_instance_id || process.env.ZAPI_CHANNEL_ID || process.env.ZAPI_INSTANCE_ID || defaults.zapi_instance_id,
      zapi_token: localSettings.zapi_token || process.env.ZAPI_TOKEN || defaults.zapi_token,
      zapi_client_token: localSettings.zapi_client_token || process.env.ZAPI_SECRET_KEY || process.env.ZAPI_CLIENT_TOKEN || defaults.zapi_client_token
    };
  },

  async updateSettings(patch) {
    const allowed = [
      'platform_name', 'fb_pixel_id', 'fb_access_token', 'fb_test_event_code',
      'fb_events_enabled', 'pix_gateway_provider', 'propix_client_id', 'propix_client_secret',
      'propix_base_url', 'propix_auto_withdraw', 'pix_api_token', 'pix_webhook_secret',
      'zapi_instance_id', 'zapi_token', 'zapi_client_token',
      'min_deposit', 'min_withdraw', 'rollover_target', 'house_fee_pct',
      'bot_win_rate_pct', 'signup_bonus', 'deposit_bonus_pct', 'maintenance_mode'
    ];
    const clean = {};
    for (const k of allowed) {
      if (patch[k] !== undefined) clean[k] = patch[k];
    }

    if (getSupabaseConfig().isConfigured) {
      const curRows = await sbRest('app_settings?id=eq.1&select=fb_events_enabled').catch(() => []);
      const rawEv = (curRows?.[0]?.fb_events_enabled && typeof curRows[0].fb_events_enabled === 'object')
        ? curRows[0].fb_events_enabled
        : {};
      const nextCfg = { ...(rawEv._config || {}) };
      if (clean.deposit_bonus_pct !== undefined) nextCfg.deposit_bonus_pct = Number(clean.deposit_bonus_pct);
      if (clean.bot_win_rate_pct !== undefined) nextCfg.bot_win_rate_pct = Number(clean.bot_win_rate_pct);

      const baseEv = stripInternalEventsMeta(
        clean.fb_events_enabled && typeof clean.fb_events_enabled === 'object'
          ? clean.fb_events_enabled
          : rawEv
      );
      clean.fb_events_enabled = {
        ...baseEv,
        ...(rawEv._presence ? { _presence: rawEv._presence } : {}),
        _config: nextCfg
      };

      const bodyToSend = { ...clean };
      for (let attempt = 0; attempt < 6; attempt++) {
        try {
          await sbRest('app_settings?id=eq.1', { method: 'PATCH', body: bodyToSend });
          return await this.getSettings();
        } catch (err) {
          const msg = String(err?.message || '');
          const colMatch = msg.match(/Could not find the '([^']+)' column/i) || msg.match(/column "([^"]+)" of relation/i);
          if (colMatch && colMatch[1] && bodyToSend[colMatch[1]] !== undefined) {
            delete bodyToSend[colMatch[1]];
            continue;
          }
          throw err;
        }
      }
      return await this.getSettings();
    }
    const store = loadLocalDb();
    store.settings = { ...store.settings, ...clean, updated_at: new Date().toISOString() };
    saveLocalDb();
    return store.settings;
  },

  async adminLogin(email, password) {
    if (getSupabaseConfig().isConfigured) {
      return await sbRpc('rpc_admin_login', { p_email: email, p_password: password });
    }
    const store = loadLocalDb();
    const hashed = hashPasswordLocal(password);
    const adm = store.admins.find(
      (a) => a.email.toLowerCase() === String(email).trim().toLowerCase() && a.password_hash === hashed
    );
    if (!adm) return null;
    adm.last_login_at = new Date().toISOString();
    saveLocalDb();
    return { id: adm.id, name: adm.name, email: adm.email, role: adm.role };
  },

  async adminChangePassword(adminId, newPassword) {
    if (getSupabaseConfig().isConfigured) {
      return await sbRpc('rpc_admin_change_password', { p_admin_id: adminId, p_new_password: newPassword });
    }
    const store = loadLocalDb();
    const adm = store.admins.find((a) => a.id === adminId) || store.admins[0];
    if (!adm) return false;
    adm.password_hash = hashPasswordLocal(newPassword);
    saveLocalDb();
    return true;
  },

  async registerUser({ name, email, password, phone = '', cpf = '', cpfMasked = '', ip = '' }) {
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanName = String(name || 'Jogador').trim();
    const cleanNick = cleanName.split(/\s+/)[0];

    if (getSupabaseConfig().isConfigured) {
      try {
        const created = await sbRpc('rpc_user_register', {
          p_name: cleanName,
          p_email: cleanEmail,
          p_password: password || '123456',
          p_phone: phone,
          p_cpf: cpf,
          p_cpf_masked: cpfMasked || '***.209.144-**',
          p_ip: ip
        });
        if (created && created.id) return created;
      } catch (err) {
        const msg = String(err?.message || '').toLowerCase();
        if (msg.includes('duplicate') || msg.includes('unique') || msg.includes('users_email_key') || err?.details?.code === '23505') {
          const dupErr = new Error('Este e-mail já está cadastrado.');
          dupErr.status = 409;
          throw dupErr;
        }
        const settings = await this.getSettings().catch(() => ({ signup_bonus: 0 }));
        try {
          const rows = await sbRest('users', {
            method: 'POST',
            body: {
              name: cleanName,
              nickname: cleanNick,
              email: cleanEmail,
              password_hash: hashPasswordLocal(password || '123456'),
              phone: phone || '',
              cpf: cpf || '',
              cpf_masked: cpfMasked || '***.209.144-**',
              balance: 0.0,
              bonus_balance: Number(settings?.signup_bonus || 0),
              referral_code: crypto.randomBytes(4).toString('hex').toUpperCase(),
              last_ip: ip || ''
            }
          });
          if (rows?.[0]) return stripHash(rows[0]);
        } catch (restErr) {
          const rMsg = String(restErr?.message || '').toLowerCase();
          if (rMsg.includes('duplicate') || rMsg.includes('unique') || restErr?.details?.code === '23505') {
            const dupErr = new Error('Este e-mail já está cadastrado.');
            dupErr.status = 409;
            throw dupErr;
          }
          throw restErr;
        }
      }
    }
    const store = loadLocalDb();
    const exists = store.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (exists) {
      const err = new Error('Este e-mail já está cadastrado.');
      err.status = 409;
      throw err;
    }
    const user = {
      id: crypto.randomUUID(),
      name: cleanName,
      nickname: cleanNick,
      email: cleanEmail,
      password_hash: hashPasswordLocal(password || '123456'),
      phone,
      cpf,
      cpf_masked: cpfMasked || '***.209.144-**',
      balance: 0.0,
      bonus_balance: Number(store.settings.signup_bonus || 0),
      wagered_total: 0.0,
      wagered_since_withdraw: 0.0,
      total_deposited: 0.0,
      total_withdrawn: 0.0,
      matches_played: 0,
      matches_won: 0,
      xp: 0,
      ranking_pts: 0,
      referral_code: crypto.randomBytes(4).toString('hex').toUpperCase(),
      is_blocked: false,
      last_ip: ip,
      last_seen_at: new Date().toISOString(),
      created_at: new Date().toISOString()
    };
    store.users.unshift(user);
    saveLocalDb();
    return stripHash(user);
  },

  async loginUser({ email, password, isGoogle = false, name = 'Julio', ip = '' }) {
    const cleanEmail = String(email).trim().toLowerCase();
    if (getSupabaseConfig().isConfigured) {
      try {
        const user = await sbRpc('rpc_user_login', {
          p_email: cleanEmail,
          p_password: password,
          p_ip: ip
        });
        if (user) return user;
      } catch (err) {
        if (String(err?.message || '').includes('CONTA_BLOQUEADA')) {
          const blkErr = new Error('Conta bloqueada pelo administrador.');
          blkErr.status = 403;
          throw blkErr;
        }
      }
      const rows = await sbRest(`users?email=eq.${encodeURIComponent(cleanEmail)}&select=*&limit=1`).catch(() => []);
      const row = rows?.[0];
      if (row && row.password_hash === hashPasswordLocal(password)) {
        if (row.is_blocked) {
          const blkErr = new Error('Conta bloqueada pelo administrador.');
          blkErr.status = 403;
          throw blkErr;
        }
        await this.touchUserSeen(row.id, ip);
        return stripHash(row);
      }
      return null;
    }

    const store = loadLocalDb();
    let user = store.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!user && isGoogle) {
      return await this.registerUser({ name, email: cleanEmail, password: 'google-oauth', ip });
    }
    if (!user) return null;
    if (!isGoogle && user.password_hash !== hashPasswordLocal(password)) return null;
    if (user.is_blocked) {
      const err = new Error('Conta bloqueada pelo administrador.');
      err.status = 403;
      throw err;
    }
    user.last_ip = ip || user.last_ip;
    user.last_seen_at = new Date().toISOString();
    saveLocalDb();
    return stripHash(user);
  },

  async getUserById(userId) {
    if (getSupabaseConfig().isConfigured) {
      const rows = await sbRest(`users?id=eq.${encodeURIComponent(userId)}&select=*`);
      return stripHash(rows?.[0] || null);
    }
    const store = loadLocalDb();
    return stripHash(store.users.find((u) => u.id === userId) || null);
  },

  async touchUserSeen(userId, clientIp = '') {
    if (!userId) return;
    const nowIso = new Date().toISOString();
    if (getSupabaseConfig().isConfigured) {
      const body = { last_seen_at: nowIso };
      if (clientIp) body.last_ip = clientIp;
      try {
        await sbRest(`users?id=eq.${encodeURIComponent(userId)}`, { method: 'PATCH', body });
      } catch {
        // non-blocking
      }
      return;
    }
    const store = loadLocalDb();
    const u = store.users.find((x) => x.id === userId);
    if (u) {
      u.last_seen_at = nowIso;
      if (clientIp) u.last_ip = clientIp;
      saveLocalDb();
    }
  },

  async updateUserProfile(userId, { name, nickname, phone }) {
    const patch = {};
    if (name !== undefined) patch.name = String(name).trim();
    if (nickname !== undefined) patch.nickname = String(nickname).trim();
    if (phone !== undefined) patch.phone = String(phone).trim();

    if (getSupabaseConfig().isConfigured) {
      const rows = await sbRest(`users?id=eq.${encodeURIComponent(userId)}`, { method: 'PATCH', body: patch });
      return stripHash(rows?.[0] || null);
    }
    const store = loadLocalDb();
    const u = store.users.find((x) => x.id === userId);
    if (!u) return null;
    Object.assign(u, patch);
    saveLocalDb();
    return stripHash(u);
  },

  async saveUserPhoneOtp(userId, otpHash, expiresAtIso) {
    const patch = {
      phone_otp_hash: otpHash,
      phone_otp_expires_at: expiresAtIso
    };
    if (getSupabaseConfig().isConfigured) {
      await sbRest(`users?id=eq.${encodeURIComponent(userId)}`, { method: 'PATCH', body: patch });
      return;
    }
    const store = loadLocalDb();
    const u = store.users.find((x) => x.id === userId);
    if (u) {
      Object.assign(u, patch);
      saveLocalDb();
    }
  },

  async confirmUserPhone(userId) {
    const patch = {
      phone_confirmed: true,
      phone_otp_hash: '',
      phone_otp_expires_at: null
    };
    if (getSupabaseConfig().isConfigured) {
      const rows = await sbRest(`users?id=eq.${encodeURIComponent(userId)}`, { method: 'PATCH', body: patch });
      return stripHash(rows?.[0] || null);
    }
    const store = loadLocalDb();
    const u = store.users.find((x) => x.id === userId);
    if (!u) return null;
    Object.assign(u, patch);
    saveLocalDb();
    return stripHash(u);
  },

  async getUserActivity(userId) {
    if (getSupabaseConfig().isConfigured) {
      const [matches, withdrawals, deposits, transactions] = await Promise.all([
        sbRest(`matches?user_id=eq.${encodeURIComponent(userId)}&order=started_at.desc&limit=30`),
        sbRest(`withdrawals?user_id=eq.${encodeURIComponent(userId)}&order=created_at.desc&limit=20`),
        sbRest(`deposits?user_id=eq.${encodeURIComponent(userId)}&order=created_at.desc&limit=20`),
        sbRest(`wallet_transactions?user_id=eq.${encodeURIComponent(userId)}&order=created_at.desc&limit=30`)
      ]);
      return { matches, withdrawals, deposits, transactions };
    }
    const store = loadLocalDb();
    return {
      matches: store.matches.filter((m) => m.user_id === userId).slice(0, 30),
      withdrawals: store.withdrawals.filter((w) => w.user_id === userId).slice(0, 20),
      deposits: store.deposits.filter((d) => d.user_id === userId).slice(0, 20),
      transactions: store.wallet_transactions.filter((t) => t.user_id === userId).slice(0, 30)
    };
  },

  async createDeposit({ userId, amount, pixTxid, pixPayload, qrcodeUrl = '', fbEventId, clientIp, userAgent }) {
    const numAmount = Number(Number(amount).toFixed(2));
    if (getSupabaseConfig().isConfigured) {
      const bodyPayload = {
        user_id: userId,
        amount: numAmount,
        status: 'pending',
        pix_txid: pixTxid,
        pix_payload: pixPayload,
        qrcode_url: qrcodeUrl || '',
        fb_event_id: fbEventId || '',
        client_ip: clientIp || '',
        user_agent: userAgent || ''
      };
      try {
        const rows = await sbRest('deposits', { method: 'POST', body: bodyPayload });
        return rows?.[0];
      } catch (err) {
        // Fallback caso a coluna qrcode_url ainda não tenha sido adicionada na tabela antiga
        if (String(err.message || '').includes('qrcode_url')) {
          delete bodyPayload.qrcode_url;
          const rows = await sbRest('deposits', { method: 'POST', body: bodyPayload });
          return { ...(rows?.[0] || {}), qrcode_url: qrcodeUrl || '' };
        }
        throw err;
      }
    }
    const store = loadLocalDb();
    const dep = {
      id: crypto.randomUUID(),
      user_id: userId,
      amount: numAmount,
      status: 'pending',
      pix_txid: pixTxid,
      pix_payload: pixPayload,
      qrcode_url: qrcodeUrl || '',
      fb_event_id: fbEventId || '',
      capi_sent: false,
      client_ip: clientIp || '',
      user_agent: userAgent || '',
      paid_at: null,
      created_at: new Date().toISOString()
    };
    store.deposits.unshift(dep);
    saveLocalDb();
    return dep;
  },

  async getDepositByIdOrTxid(identifier) {
    const clean = String(identifier || '').trim();
    if (!clean) return null;
    if (getSupabaseConfig().isConfigured) {
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(clean);
      const query = isUuid
        ? `deposits?or=(id.eq.${encodeURIComponent(clean)},pix_txid.eq.${encodeURIComponent(clean)})&select=*&limit=1`
        : `deposits?pix_txid=eq.${encodeURIComponent(clean)}&select=*&limit=1`;
      const rows = await sbRest(query);
      return rows?.[0] || null;
    }
    const store = loadLocalDb();
    return store.deposits.find((d) => d.id === clean || d.pix_txid === clean) || null;
  },

  async approveDeposit(depositIdOrTxid, confirmedAmount = null) {
    const cleanId = String(depositIdOrTxid || '').trim();
    const cleanAmount = confirmedAmount !== null && confirmedAmount !== undefined && Number(confirmedAmount) > 0
      ? Number(Number(confirmedAmount).toFixed(2))
      : null;

    if (getSupabaseConfig().isConfigured) {
      const settings = await this.getSettings().catch(() => ({ min_deposit: 20, deposit_bonus_pct: 200 }));
      let rpcRes = null;
      try {
        rpcRes = await sbRpc('rpc_approve_deposit', {
          p_identifier: cleanId,
          p_confirmed_amount: cleanAmount
        });
      } catch (err) {
        const depRow = await this.getDepositByIdOrTxid(cleanId);
        if (!depRow) throw err;
        if (cleanAmount && cleanAmount !== Number(depRow.amount) && depRow.status !== 'paid') {
          await sbRest(`deposits?id=eq.${encodeURIComponent(depRow.id)}`, {
            method: 'PATCH',
            body: { amount: cleanAmount }
          });
        }
        rpcRes = await sbRpc('rpc_approve_deposit', { p_deposit_id: depRow.id });
      }

      // Garante o crédito automático do bônus no Supabase mesmo se a função SQL antiga ainda estiver ativa
      if (rpcRes && !rpcRes.already_paid && !rpcRes.bonus_credited) {
        const finalDepAmt = Number(rpcRes.deposit?.amount || cleanAmount || 0);
        const bonusVal = calculateDepositBonus(finalDepAmt, settings);
        if (bonusVal > 0 && rpcRes.user?.id) {
          const nextBonus = Number(((Number(rpcRes.user.bonus_balance || 0)) + bonusVal).toFixed(2));
          const updatedRows = await sbRest(`users?id=eq.${encodeURIComponent(rpcRes.user.id)}`, {
            method: 'PATCH',
            body: { bonus_balance: nextBonus }
          }).catch(() => null);
          if (updatedRows?.[0]) {
            rpcRes.user = stripHash(updatedRows[0]);
          } else {
            rpcRes.user.bonus_balance = nextBonus;
          }
          await sbRest('wallet_transactions', {
            method: 'POST',
            body: {
              user_id: rpcRes.user.id,
              type: 'bonus',
              amount: bonusVal,
              balance_after: Number(rpcRes.user.balance || 0),
              description: `Bônus de Depósito PIX (+R$ ${bonusVal.toFixed(2)})`,
              reference_id: rpcRes.deposit?.id || null
            }
          }).catch(() => {});
          rpcRes.bonus_amount = bonusVal;
          if (rpcRes.deposit) rpcRes.deposit.bonus_amount = bonusVal;
        }
      }
      return rpcRes;
    }

    const store = loadLocalDb();
    const dep = store.deposits.find((d) => d.id === cleanId || d.pix_txid === cleanId);
    if (!dep) throw new Error('Depósito não encontrado.');
    const user = store.users.find((u) => u.id === dep.user_id);
    if (!user) throw new Error('Usuário do depósito não encontrado.');

    if (dep.status === 'paid') {
      return { already_paid: true, deposit: dep, user: stripHash(user) };
    }
    const creditVal = cleanAmount || Number(dep.amount);
    const bonusVal = calculateDepositBonus(creditVal, store.settings);
    dep.amount = creditVal;
    dep.bonus_amount = bonusVal;
    dep.status = 'paid';
    dep.paid_at = new Date().toISOString();
    user.balance = Number((user.balance + creditVal).toFixed(2));
    user.bonus_balance = Number(((user.bonus_balance || 0) + bonusVal).toFixed(2));
    user.total_deposited = Number(((user.total_deposited || 0) + creditVal).toFixed(2));
    store.wallet_transactions.unshift({
      id: crypto.randomUUID(),
      user_id: user.id,
      type: 'deposit',
      amount: creditVal,
      balance_after: user.balance,
      description: 'Depósito PIX aprovado (Gateway)',
      reference_id: dep.id,
      created_at: new Date().toISOString()
    });
    if (bonusVal > 0) {
      store.wallet_transactions.unshift({
        id: crypto.randomUUID(),
        user_id: user.id,
        type: 'bonus',
        amount: bonusVal,
        balance_after: user.balance,
        description: `Bônus de Depósito PIX (+R$ ${bonusVal.toFixed(2)})`,
        reference_id: dep.id,
        created_at: new Date().toISOString()
      });
    }
    saveLocalDb();
    return { already_paid: false, bonus_amount: bonusVal, deposit: dep, user: stripHash(user) };
  },

  async cancelDeposit(depositId) {
    if (getSupabaseConfig().isConfigured) {
      const rows = await sbRest(`deposits?id=eq.${encodeURIComponent(depositId)}`, {
        method: 'PATCH',
        body: { status: 'cancelled' }
      });
      return rows?.[0];
    }
    const store = loadLocalDb();
    const dep = store.deposits.find((d) => d.id === depositId);
    if (dep && dep.status === 'pending') {
      dep.status = 'cancelled';
      saveLocalDb();
    }
    return dep;
  },

  async markDepositCapiSent(depositId) {
    if (getSupabaseConfig().isConfigured) {
      await sbRest(`deposits?id=eq.${encodeURIComponent(depositId)}`, {
        method: 'PATCH',
        body: { capi_sent: true }
      });
      return;
    }
    const store = loadLocalDb();
    const dep = store.deposits.find((d) => d.id === depositId);
    if (dep) {
      dep.capi_sent = true;
      saveLocalDb();
    }
  },

  async requestWithdrawal({ userId, amount, pixKey, pixKeyType = 'CPF' }) {
    const numAmount = Number(Number(amount).toFixed(2));
    if (getSupabaseConfig().isConfigured) {
      return await sbRpc('rpc_request_withdrawal', {
        p_user_id: userId,
        p_amount: numAmount,
        p_pix_key: pixKey,
        p_pix_key_type: pixKeyType
      });
    }
    const store = loadLocalDb();
    const user = store.users.find((u) => u.id === userId);
    if (!user) throw new Error('Usuário não encontrado.');
    if (user.balance < numAmount) throw new Error('Saldo insuficiente.');
    user.balance = Number((user.balance - numAmount).toFixed(2));
    user.wagered_since_withdraw = 0;
    const w = {
      id: crypto.randomUUID(),
      user_id: userId,
      amount: numAmount,
      pix_key: pixKey,
      pix_key_type: pixKeyType,
      status: 'pending',
      admin_note: '',
      processed_at: null,
      created_at: new Date().toISOString()
    };
    store.withdrawals.unshift(w);
    store.wallet_transactions.unshift({
      id: crypto.randomUUID(),
      user_id: userId,
      type: 'withdraw',
      amount: -numAmount,
      balance_after: user.balance,
      description: `Saque PIX (${pixKeyType})`,
      reference_id: w.id,
      created_at: new Date().toISOString()
    });
    saveLocalDb();
    return { withdrawal: w, user: stripHash(user) };
  },

  async getWithdrawalById(withdrawalId) {
    if (getSupabaseConfig().isConfigured) {
      const rows = await sbRest(`withdrawals?id=eq.${encodeURIComponent(withdrawalId)}&select=*,users(id,name,email,phone,cpf)&limit=1`);
      return rows?.[0] || null;
    }
    const store = loadLocalDb();
    const w = store.withdrawals.find((x) => x.id === withdrawalId);
    if (!w) return null;
    const u = store.users.find((x) => x.id === w.user_id);
    return { ...w, users: u ? stripHash(u) : null };
  },

  async processWithdrawal(withdrawalId, action, note = '') {
    if (getSupabaseConfig().isConfigured) {
      return await sbRpc('rpc_process_withdrawal', {
        p_withdrawal_id: withdrawalId,
        p_action: action,
        p_note: note
      });
    }
    const store = loadLocalDb();
    const w = store.withdrawals.find((x) => x.id === withdrawalId);
    if (!w) throw new Error('Saque não encontrado.');
    if (w.status !== 'pending') throw new Error('Este saque já foi processado.');
    const user = store.users.find((u) => u.id === w.user_id);

    w.status = action === 'paid' ? 'paid' : 'rejected';
    w.admin_note = note || (action === 'paid' ? 'Pago via PIX' : 'Recusado e estornado');
    w.processed_at = new Date().toISOString();

    if (user) {
      if (action === 'paid') {
        user.total_withdrawn = Number(((user.total_withdrawn || 0) + w.amount).toFixed(2));
      } else {
        user.balance = Number((user.balance + w.amount).toFixed(2));
        store.wallet_transactions.unshift({
          id: crypto.randomUUID(),
          user_id: user.id,
          type: 'withdraw_refund',
          amount: w.amount,
          balance_after: user.balance,
          description: 'Estorno de saque recusado',
          reference_id: w.id,
          created_at: new Date().toISOString()
        });
      }
    }
    saveLocalDb();
    return { withdrawal: w, user: stripHash(user) };
  },

  async startMatch({ userId, matchCode, gameId, gameTitle, mode, opponent, entry, fee, netPrize, seedHash }) {
    const numEntry = Number(Number(entry).toFixed(2));
    const numFee = Number(Number(fee || 0).toFixed(2));
    const numPrize = Number(Number(netPrize).toFixed(2));

    if (getSupabaseConfig().isConfigured) {
      try {
        return await sbRpc('rpc_match_start', {
          p_user_id: userId,
          p_match_code: matchCode,
          p_game_id: gameId,
          p_game_title: gameTitle,
          p_mode: mode || 'SOLO',
          p_opponent: opponent,
          p_entry: numEntry,
          p_fee: numFee,
          p_net_prize: numPrize,
          p_seed_hash: seedHash || ''
        });
      } catch (err) {
        // Permite jogar usando Saldo Real + Saldo Bônus mesmo se a função SQL antiga verificar apenas balance
        if (!String(err?.message || '').includes('SALDO_INSUFICIENTE')) throw err;
        const uRow = await this.getUserById(userId);
        const totalAvail = Number(((Number(uRow?.balance || 0)) + (Number(uRow?.bonus_balance || 0))).toFixed(2));
        if (!uRow || totalAvail < numEntry) throw err;
        const paidReal = Math.min(Number(uRow.balance || 0), numEntry);
        const paidBonus = Number((numEntry - paidReal).toFixed(2));
        const nextBal = Number((Number(uRow.balance || 0) - paidReal).toFixed(2));
        const nextBonus = Number((Number(uRow.bonus_balance || 0) - paidBonus).toFixed(2));
        const updatedUsers = await sbRest(`users?id=eq.${encodeURIComponent(userId)}`, {
          method: 'PATCH',
          body: {
            balance: nextBal,
            bonus_balance: nextBonus,
            wagered_total: Number((Number(uRow.wagered_total || 0) + numEntry).toFixed(2)),
            wagered_since_withdraw: Number((Number(uRow.wagered_since_withdraw || 0) + paidReal).toFixed(2)),
            matches_played: Number(uRow.matches_played || 0) + 1,
            last_seen_at: new Date().toISOString()
          }
        });
        const createdMatches = await sbRest('matches', {
          method: 'POST',
          body: {
            match_code: matchCode,
            user_id: userId,
            game_id: gameId,
            game_title: gameTitle,
            mode: mode || 'SOLO',
            opponent_name: opponent,
            entry_amount: numEntry,
            fee_amount: numFee,
            net_prize: numPrize,
            profit_loss: -numEntry,
            house_profit: numEntry,
            result: 'in_progress',
            final_score: 'Em andamento',
            seed_hash: seedHash || ''
          }
        });
        const matchRow = createdMatches?.[0];
        await sbRest('wallet_transactions', {
          method: 'POST',
          body: {
            user_id: userId,
            type: 'bet_entry',
            amount: -numEntry,
            balance_after: nextBal,
            description: `Entrada • ${gameTitle} (${matchCode})`,
            reference_id: matchRow?.id || null
          }
        }).catch(() => {});
        return { match: matchRow, user: stripHash(updatedUsers?.[0] || { ...uRow, balance: nextBal, bonus_balance: nextBonus }) };
      }
    }

    const store = loadLocalDb();
    const user = store.users.find((u) => u.id === userId);
    if (!user) throw new Error('Usuário não encontrado.');
    const totalAvailable = Number(((user.balance || 0) + (user.bonus_balance || 0)).toFixed(2));
    if (totalAvailable < numEntry) throw new Error('Saldo insuficiente.');

    const paidFromReal = Math.min(Number(user.balance || 0), numEntry);
    const paidFromBonus = Number((numEntry - paidFromReal).toFixed(2));
    user.balance = Number(((user.balance || 0) - paidFromReal).toFixed(2));
    user.bonus_balance = Number(((user.bonus_balance || 0) - paidFromBonus).toFixed(2));
    user.wagered_total = Number(((user.wagered_total || 0) + numEntry).toFixed(2));
    user.wagered_since_withdraw = Number(((user.wagered_since_withdraw || 0) + paidFromReal).toFixed(2));
    user.matches_played = (user.matches_played || 0) + 1;
    user.last_seen_at = new Date().toISOString();

    const match = {
      id: crypto.randomUUID(),
      match_code: matchCode,
      user_id: userId,
      game_id: gameId,
      game_title: gameTitle,
      mode: mode || 'SOLO',
      opponent_name: opponent,
      entry_amount: numEntry,
      fee_amount: numFee,
      net_prize: numPrize,
      profit_loss: -numEntry,
      house_profit: numEntry,
      result: 'in_progress',
      final_score: 'Em andamento',
      moves_log: [],
      seed_hash: seedHash || '',
      started_at: new Date().toISOString(),
      finished_at: null
    };
    store.matches.unshift(match);
    store.wallet_transactions.unshift({
      id: crypto.randomUUID(),
      user_id: userId,
      type: 'bet_entry',
      amount: -numEntry,
      balance_after: user.balance,
      description: `Entrada • ${gameTitle} (${matchCode})`,
      reference_id: match.id,
      created_at: new Date().toISOString()
    });
    saveLocalDb();
    return { match, user: stripHash(user) };
  },

  async finishMatch({ matchId, didWin, finalScore, movesLog = [] }) {
    if (getSupabaseConfig().isConfigured) {
      return await sbRpc('rpc_match_finish', {
        p_match_id: matchId,
        p_did_win: Boolean(didWin),
        p_final_score: finalScore || (didWin ? 'Vitória' : 'Derrota'),
        p_moves_log: movesLog
      });
    }
    const store = loadLocalDb();
    const match = store.matches.find((m) => m.id === matchId);
    if (!match) throw new Error('Partida não encontrada.');
    const user = store.users.find((u) => u.id === match.user_id);

    if (match.result !== 'in_progress') {
      return { match, user: stripHash(user) };
    }

    const xpEarned = Math.max(25, Math.round(match.entry_amount * 100));
    const ptsEarned = didWin ? Math.max(25, Math.round(match.net_prize * 100)) : 0;
    const clientPl = didWin
      ? Number((match.net_prize - match.entry_amount).toFixed(2))
      : -match.entry_amount;

    match.result = didWin ? 'win' : 'loss';
    match.final_score = finalScore || (didWin ? 'Vitória' : 'Derrota');
    match.profit_loss = clientPl;
    match.house_profit = Number((-clientPl).toFixed(2));
    match.moves_log = movesLog;
    match.finished_at = new Date().toISOString();

    if (user) {
      if (didWin) {
        user.balance = Number((user.balance + match.net_prize).toFixed(2));
        user.matches_won = (user.matches_won || 0) + 1;
        store.wallet_transactions.unshift({
          id: crypto.randomUUID(),
          user_id: user.id,
          type: 'bet_win',
          amount: match.net_prize,
          balance_after: user.balance,
          description: `Prêmio • ${match.game_title} (${match.match_code})`,
          reference_id: match.id,
          created_at: new Date().toISOString()
        });
      }
      user.xp = (user.xp || 0) + xpEarned;
      user.ranking_pts = (user.ranking_pts || 0) + ptsEarned;
      user.last_seen_at = new Date().toISOString();
    }
    saveLocalDb();
    return { match, user: stripHash(user), xp_earned: xpEarned, pts_earned: ptsEarned };
  },

  async logPixelEvent(entry) {
    const row = {
      event_name: entry.eventName,
      event_id: entry.eventId || '',
      user_id: entry.userId || null,
      user_email: entry.userEmail || '',
      value: typeof entry.value === 'number' ? Number(entry.value.toFixed(2)) : null,
      currency: entry.currency || 'BRL',
      source: entry.source || 'browser+capi',
      capi_status: entry.capiStatus ?? null,
      capi_response: entry.capiResponse || {},
      client_ip: entry.clientIp || '',
      user_agent: entry.userAgent || ''
    };
    if (getSupabaseConfig().isConfigured) {
      try {
        await sbRest('pixel_events_log', { method: 'POST', body: row });
      } catch {
        // non-blocking log
      }
      return;
    }
    const store = loadLocalDb();
    store.pixel_events_log.unshift({ id: crypto.randomUUID(), ...row, created_at: new Date().toISOString() });
    store.pixel_events_log = store.pixel_events_log.slice(0, 10000);
    saveLocalDb();
  },

  async getPresenceSnapshot() {
    if (getSupabaseConfig().isConfigured) {
      const rows = await sbRest('app_settings?id=eq.1&select=fb_events_enabled').catch(() => []);
      return sanitizePresence(rows?.[0]?.fb_events_enabled?._presence);
    }
    const store = loadLocalDb();
    store.presence = sanitizePresence(store.presence);
    return store.presence;
  },

  async savePresenceSnapshot(presenceObj) {
    const clean = sanitizePresence(presenceObj);
    if (getSupabaseConfig().isConfigured) {
      const rows = await sbRest('app_settings?id=eq.1&select=fb_events_enabled').catch(() => []);
      const rawEv = (rows?.[0]?.fb_events_enabled && typeof rows[0].fb_events_enabled === 'object') ? rows[0].fb_events_enabled : {};
      const curEv = stripInternalEventsMeta(rawEv);
      const nextEv = { ...curEv, _presence: clean };
      if (rawEv._config) nextEv._config = rawEv._config;
      await sbRest('app_settings?id=eq.1', {
        method: 'PATCH',
        body: { fb_events_enabled: nextEv }
      }).catch(() => {});
      return clean;
    }
    const store = loadLocalDb();
    store.presence = clean;
    saveLocalDb();
    return clean;
  },

  async recordPresencePing({
    visitorId,
    sessionId,
    userId = null,
    userName = '',
    userEmail = '',
    clientIp = '',
    userAgent = '',
    path = '/'
  }) {
    const vid = String(visitorId || clientIp || 'anon').trim().slice(0, 80);
    const sid = String(sessionId || vid).trim().slice(0, 80);
    const now = Date.now();
    const presence = await this.getPresenceSnapshot();

    if (!presence.unique_ids.includes(vid)) {
      presence.unique_ids.push(vid);
    }
    if (!presence.counted_sessions.includes(sid)) {
      presence.counted_sessions.push(sid);
      presence.sessions_total += 1;
    }

    const prev = presence.active[vid];
    presence.active[vid] = {
      visitor_id: vid,
      session_id: sid,
      user_id: userId || prev?.user_id || null,
      user_name: userName || prev?.user_name || '',
      user_email: userEmail || prev?.user_email || '',
      ip: clientIp || prev?.ip || '',
      device: /Mobile|Android|iPhone|iPad/i.test(userAgent) ? 'Celular' : 'Computador',
      path: String(path || '/').slice(0, 60),
      firstSeenMs: prev?.firstSeenMs || now,
      lastSeenMs: now
    };

    const saved = await this.savePresenceSnapshot(presence);
    if (userId) {
      await this.touchUserSeen(userId, clientIp);
    }
    return {
      online_now: Object.keys(saved.active).length,
      total_accesses: saved.sessions_total,
      unique_visitors: saved.unique_ids.length
    };
  },

  async recordPresenceLeave({ visitorId, sessionId }) {
    const vid = String(visitorId || '').trim();
    const sid = String(sessionId || '').trim();
    if (!vid && !sid) return;
    const presence = await this.getPresenceSnapshot();
    let changed = false;
    if (vid && presence.active[vid]) {
      delete presence.active[vid];
      changed = true;
    }
    if (sid) {
      for (const [k, info] of Object.entries(presence.active)) {
        if (info?.session_id === sid) {
          delete presence.active[k];
          changed = true;
        }
      }
    }
    if (changed) {
      await this.savePresenceSnapshot(presence);
    }
  },

  async resetAdminData() {
    if (getSupabaseConfig().isConfigured) {
      const rows = await sbRest('app_settings?id=eq.1&select=fb_events_enabled').catch(() => []);
      const rawEv = (rows?.[0]?.fb_events_enabled && typeof rows[0].fb_events_enabled === 'object') ? rows[0].fb_events_enabled : {};
      const curEv = stripInternalEventsMeta(rawEv);
      const nextEv = { ...curEv, _presence: createEmptyPresence() };
      if (rawEv._config) nextEv._config = rawEv._config;
      await sbRest('app_settings?id=eq.1', {
        method: 'PATCH',
        body: { fb_events_enabled: nextEv }
      }).catch(() => {});
      await sbRest('pixel_events_log?id=not.is.null', { method: 'DELETE' });
      await sbRest('wallet_transactions?id=not.is.null', { method: 'DELETE' });
      await sbRest('matches?id=not.is.null', { method: 'DELETE' });
      await sbRest('deposits?id=not.is.null', { method: 'DELETE' });
      await sbRest('withdrawals?id=not.is.null', { method: 'DELETE' });
      await sbRest('users?id=not.is.null', { method: 'DELETE' });
      return { ok: true, mode: 'supabase' };
    }
    const store = loadLocalDb();
    store.users = [];
    store.deposits = [];
    store.withdrawals = [];
    store.matches = [];
    store.wallet_transactions = [];
    store.pixel_events_log = [];
    store.presence = createEmptyPresence();
    saveLocalDb();
    return { ok: true, mode: 'local_fallback' };
  },

  // ==================== ADMIN QUERIES ====================
  async getAdminOverview() {
    if (getSupabaseConfig().isConfigured) {
      try {
        const [ovRows, recentMatches, recentDeposits, recentUsers, allMatches, presence] = await Promise.all([
          sbRest('v_admin_overview?select=*'),
          sbRest('matches?select=*,users(name,email,nickname)&order=started_at.desc&limit=12'),
          sbRest('deposits?select=*,users(name,email,nickname)&order=created_at.desc&limit=10'),
          sbRest('users?select=*&order=created_at.desc&limit=10').catch(() => []),
          sbRest('matches?select=game_id,game_title,entry_amount,house_profit,result&limit=1000'),
          this.getPresenceSnapshot()
        ]);
        const kpis = { ...(ovRows?.[0] || {}) };
        const onlineVisitorsList = Object.values(presence.active).sort((a, b) => b.lastSeenMs - a.lastSeenMs);
        kpis.online_now = onlineVisitorsList.length;
        kpis.total_accesses = presence.sessions_total;
        kpis.unique_visitors = presence.unique_ids.length;
        kpis.visitors_online_15m = onlineVisitorsList.length;
        kpis.active_users_15m = onlineVisitorsList.filter((v) => Boolean(v.user_id)).length;

        return {
          storage_mode: 'supabase',
          storage_status: this.getStorageStatus(),
          kpis,
          online_visitors: onlineVisitorsList,
          recent_users: (recentUsers || []).map(stripHash),
          by_game: aggregateByGame(allMatches || []),
          recent_matches: recentMatches || [],
          recent_deposits: recentDeposits || []
        };
      } catch (err) {
        if (err?.details?.code === '42501' || String(err?.message || '').toLowerCase().includes('permission denied')) {
          return {
            storage_mode: 'supabase',
            storage_status: { ...this.getStorageStatus(), missing_grants: true, grant_error: err.message },
            kpis: {},
            online_visitors: [],
            recent_users: [],
            by_game: aggregateByGame([]),
            recent_matches: [],
            recent_deposits: []
          };
        }
        throw err;
      }
    }

    const store = loadLocalDb();
    store.presence = sanitizePresence(store.presence);
    const onlineVisitorsList = Object.values(store.presence.active).sort((a, b) => b.lastSeenMs - a.lastSeenMs);
    const userMap = new Map(store.users.map((u) => [u.id, u]));
    const attachUser = (row) => ({
      ...row,
      users: userMap.get(row.user_id)
        ? {
            name: userMap.get(row.user_id).name,
            email: userMap.get(row.user_id).email,
            nickname: userMap.get(row.user_id).nickname
          }
        : { name: 'Cliente', email: '', nickname: '' }
    });

    const paidDeps = store.deposits.filter((d) => d.status === 'paid');
    const pendDeps = store.deposits.filter((d) => d.status === 'pending');
    const paidWiths = store.withdrawals.filter((w) => w.status === 'paid');
    const pendWiths = store.withdrawals.filter((w) => w.status === 'pending');
    const finishedMatches = store.matches.filter((m) => m.result === 'win' || m.result === 'loss');

    return {
      storage_mode: 'local_fallback',
      storage_status: this.getStorageStatus(),
      kpis: {
        online_now: onlineVisitorsList.length,
        total_accesses: store.presence.sessions_total,
        unique_visitors: store.presence.unique_ids.length,
        visitors_online_15m: onlineVisitorsList.length,
        total_users: store.users.length,
        active_users_15m: onlineVisitorsList.filter((v) => Boolean(v.user_id)).length,
        total_user_balances: sumBy(store.users, 'balance'),
        total_deposits_paid: sumBy(paidDeps, 'amount'),
        count_deposits_paid: paidDeps.length,
        count_deposits_pending: pendDeps.length,
        total_withdrawals_paid: sumBy(paidWiths, 'amount'),
        total_withdrawals_pending: sumBy(pendWiths, 'amount'),
        count_withdrawals_pending: pendWiths.length,
        total_matches: store.matches.length,
        total_wagered: sumBy(store.matches, 'entry_amount'),
        house_ggr: sumBy(finishedMatches, 'house_profit'),
        total_pixel_events: store.pixel_events_log.length
      },
      online_visitors: onlineVisitorsList,
      recent_users: store.users.slice(0, 10).map(stripHash),
      by_game: aggregateByGame(store.matches),
      recent_matches: store.matches.slice(0, 12).map(attachUser),
      recent_deposits: store.deposits.slice(0, 10).map(attachUser)
    };
  },

  async listMatches({ gameId = '', result = '', search = '' } = {}) {
    if (getSupabaseConfig().isConfigured) {
      const filters = ['select=*,users(name,email,nickname)', 'order=started_at.desc', 'limit=150'];
      if (gameId) filters.push(`game_id=eq.${encodeURIComponent(gameId)}`);
      if (result) filters.push(`result=eq.${encodeURIComponent(result)}`);
      let rows = await sbRest(`matches?${filters.join('&')}`);
      if (search) {
        const q = search.toLowerCase();
        rows = rows.filter((m) =>
          (m.match_code || '').toLowerCase().includes(q) ||
          (m.opponent_name || '').toLowerCase().includes(q) ||
          (m.users?.name || '').toLowerCase().includes(q) ||
          (m.users?.email || '').toLowerCase().includes(q)
        );
      }
      return rows;
    }

    const store = loadLocalDb();
    const userMap = new Map(store.users.map((u) => [u.id, u]));
    let rows = store.matches.map((m) => ({
      ...m,
      users: userMap.get(m.user_id) || { name: 'Cliente', email: '' }
    }));
    if (gameId) rows = rows.filter((m) => m.game_id === gameId);
    if (result) rows = rows.filter((m) => m.result === result);
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter((m) =>
        (m.match_code || '').toLowerCase().includes(q) ||
        (m.opponent_name || '').toLowerCase().includes(q) ||
        (m.users?.name || '').toLowerCase().includes(q) ||
        (m.users?.email || '').toLowerCase().includes(q)
      );
    }
    return rows.slice(0, 150);
  },

  async listDeposits({ status = '', search = '' } = {}) {
    if (getSupabaseConfig().isConfigured) {
      const filters = ['select=*,users(name,email,phone,cpf_masked)', 'order=created_at.desc', 'limit=150'];
      if (status) filters.push(`status=eq.${encodeURIComponent(status)}`);
      let rows = await sbRest(`deposits?${filters.join('&')}`);
      if (search) {
        const q = search.toLowerCase();
        rows = rows.filter((d) =>
          (d.pix_txid || '').toLowerCase().includes(q) ||
          (d.users?.name || '').toLowerCase().includes(q) ||
          (d.users?.email || '').toLowerCase().includes(q)
        );
      }
      return rows;
    }
    const store = loadLocalDb();
    const userMap = new Map(store.users.map((u) => [u.id, u]));
    let rows = store.deposits.map((d) => ({
      ...d,
      users: userMap.get(d.user_id) || { name: 'Cliente', email: '' }
    }));
    if (status) rows = rows.filter((d) => d.status === status);
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter((d) =>
        (d.pix_txid || '').toLowerCase().includes(q) ||
        (d.users?.name || '').toLowerCase().includes(q) ||
        (d.users?.email || '').toLowerCase().includes(q)
      );
    }
    return rows.slice(0, 150);
  },

  async listWithdrawals({ status = '' } = {}) {
    if (getSupabaseConfig().isConfigured) {
      const filters = ['select=*,users(name,email,phone,balance,wagered_since_withdraw)', 'order=created_at.desc', 'limit=150'];
      if (status) filters.push(`status=eq.${encodeURIComponent(status)}`);
      return await sbRest(`withdrawals?${filters.join('&')}`);
    }
    const store = loadLocalDb();
    const userMap = new Map(store.users.map((u) => [u.id, u]));
    let rows = store.withdrawals.map((w) => ({
      ...w,
      users: userMap.get(w.user_id) || { name: 'Cliente', email: '', balance: 0 }
    }));
    if (status) rows = rows.filter((w) => w.status === status);
    return rows.slice(0, 150);
  },

  async listUsers({ search = '' } = {}) {
    const presence = await this.getPresenceSnapshot();
    const onlineUserIds = new Set(
      Object.values(presence.active)
        .map((v) => v.user_id)
        .filter(Boolean)
    );

    if (getSupabaseConfig().isConfigured) {
      let rows = await sbRest('users?select=*&order=created_at.desc&limit=500');
      rows = rows.map((u) => ({
        ...stripHash(u),
        is_online_now: onlineUserIds.has(u.id) || Boolean(u.last_seen_at && Date.now() - new Date(u.last_seen_at).getTime() <= ONLINE_TTL_MS)
      }));
      if (search) {
        const q = search.toLowerCase();
        rows = rows.filter((u) =>
          (u.name || '').toLowerCase().includes(q) ||
          (u.nickname || '').toLowerCase().includes(q) ||
          (u.email || '').toLowerCase().includes(q) ||
          (u.phone || '').toLowerCase().includes(q) ||
          (u.cpf || '').toLowerCase().includes(q)
        );
      }
      return rows;
    }
    const store = loadLocalDb();
    let rows = store.users.map((u) => ({
      ...stripHash(u),
      is_online_now: onlineUserIds.has(u.id) || Boolean(u.last_seen_at && Date.now() - new Date(u.last_seen_at).getTime() <= ONLINE_TTL_MS)
    }));
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter((u) =>
        (u.name || '').toLowerCase().includes(q) ||
        (u.nickname || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.phone || '').toLowerCase().includes(q) ||
        (u.cpf || '').toLowerCase().includes(q)
      );
    }
    return rows;
  },

  async adminAdjustBalance({ userId, delta, isBonus = false, reason = '' }) {
    const numDelta = Number(Number(delta).toFixed(2));
    if (getSupabaseConfig().isConfigured) {
      return await sbRpc('rpc_admin_adjust_balance', {
        p_user_id: userId,
        p_delta: numDelta,
        p_is_bonus: Boolean(isBonus),
        p_reason: reason || 'Ajuste manual (Admin)'
      });
    }
    const store = loadLocalDb();
    const u = store.users.find((x) => x.id === userId);
    if (!u) throw new Error('Usuário não encontrado.');
    if (isBonus) {
      u.bonus_balance = Math.max(0, Number(((u.bonus_balance || 0) + numDelta).toFixed(2)));
    } else {
      u.balance = Math.max(0, Number((u.balance + numDelta).toFixed(2)));
    }
    store.wallet_transactions.unshift({
      id: crypto.randomUUID(),
      user_id: u.id,
      type: isBonus ? 'bonus' : 'admin_adjust',
      amount: numDelta,
      balance_after: u.balance,
      description: reason || 'Ajuste manual (Admin)',
      reference_id: null,
      created_at: new Date().toISOString()
    });
    saveLocalDb();
    return stripHash(u);
  },

  async adminToggleBlockUser(userId, isBlocked) {
    if (getSupabaseConfig().isConfigured) {
      const rows = await sbRest(`users?id=eq.${encodeURIComponent(userId)}`, {
        method: 'PATCH',
        body: { is_blocked: Boolean(isBlocked) }
      });
      return stripHash(rows?.[0]);
    }
    const store = loadLocalDb();
    const u = store.users.find((x) => x.id === userId);
    if (!u) throw new Error('Usuário não encontrado.');
    u.is_blocked = Boolean(isBlocked);
    saveLocalDb();
    return stripHash(u);
  },

  async listPixelLogs() {
    if (getSupabaseConfig().isConfigured) {
      return await sbRest('pixel_events_log?select=*&order=created_at.desc&limit=100');
    }
    return loadLocalDb().pixel_events_log.slice(0, 100);
  }
};

function sumBy(arr, key) {
  return Number(arr.reduce((acc, item) => acc + Number(item[key] || 0), 0).toFixed(2));
}

function aggregateByGame(matches) {
  const catalog = [
    { game_id: 'truco-paulista', game_title: 'Truco Paulista' },
    { game_id: 'truco-mineiro', game_title: 'Truco Mineiro' },
    { game_id: 'cacheta', game_title: 'Cacheta' },
    { game_id: 'domino', game_title: 'Dominó' }
  ];
  return catalog.map((g) => {
    const sub = matches.filter((m) => m.game_id === g.game_id);
    const fin = sub.filter((m) => m.result === 'win' || m.result === 'loss');
    return {
      game_id: g.game_id,
      game_title: g.game_title,
      count: sub.length,
      wins: sub.filter((m) => m.result === 'win').length,
      losses: sub.filter((m) => m.result === 'loss').length,
      wagered: sumBy(sub, 'entry_amount'),
      house_profit: sumBy(fin, 'house_profit')
    };
  });
}

module.exports = db;
