const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const db = require('../lib/db');
const { signToken, verifyToken, extractBearerToken, getClientIp } = require('../lib/auth');
const { sendFacebookCapiEvent } = require('../lib/facebook-capi');
const {
  getProPixCredentials,
  normalizeProPixStatus,
  createProPixDeposit,
  checkProPixTransaction,
  getProPixBalance,
  createProPixWithdraw
} = require('../lib/propix');

function parseJsonBody(req) {
  return new Promise((resolve) => {
    if (req.body && typeof req.body === 'object') {
      resolve(req.body);
      return;
    }
    if (typeof req.body === 'string') {
      try {
        resolve(JSON.parse(req.body));
      } catch {
        resolve({});
      }
      return;
    }
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) req.destroy();
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function requireUserSession(req) {
  const token = extractBearerToken(req);
  const decoded = verifyToken(token);
  if (!decoded || decoded.scope !== 'player' || !decoded.sub) return null;
  return decoded;
}

function requireAdminSession(req) {
  const token = extractBearerToken(req);
  const decoded = verifyToken(token);
  if (!decoded || decoded.scope !== 'admin' || !decoded.sub) return null;
  return decoded;
}

function normalizeBrazilPhone(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('55') && digits.length >= 12) return digits;
  if (digits.length >= 10 && digits.length <= 11) return `55${digits}`;
  return digits;
}

function hashOtpCode(code) {
  return crypto.createHash('sha256').update(`naipe_otp:${String(code).trim()}`).digest('hex');
}

async function sendZapiWhatsappOtp({ settings, phone, code }) {
  const channelId = String(
    settings.zapi_instance_id ||
    process.env.ZAPI_CHANNEL_ID ||
    process.env.ZAPI_INSTANCE_ID ||
    '01A2B379D88A7AA1952BBB321CE642DA'
  ).trim();
  const channelToken = String(
    settings.zapi_token ||
    process.env.ZAPI_TOKEN ||
    '3F5F066E3C23EAA8E44FE284'
  ).trim();
  const secretKey = String(
    settings.zapi_client_token ||
    process.env.ZAPI_SECRET_KEY ||
    process.env.ZAPI_CLIENT_TOKEN ||
    ''
  ).trim();

  if (!channelId || (!secretKey && !channelToken)) {
    return { configured: false, sent: false };
  }

  const cleanPhone = normalizeBrazilPhone(phone);
  if (cleanPhone.length < 12) {
    throw new Error('Número de celular inválido. Informe DDD + número (ex: 11999999999).');
  }

  const textMsg = `*${settings.platform_name || 'Naipe'}* — Seu código de confirmação de celular é: *${code}*\n\nVálido por 10 minutos.`;
  const bearerKey = secretKey || channelToken;
  const omniUrl = `https://api.omni.z-api.io/v1/channels/${encodeURIComponent(channelId)}/messages`;

  const zRes = await fetch(omniUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${bearerKey}`
    },
    body: JSON.stringify({
      recipient: {
        identifier: cleanPhone
      },
      content: {
        type: 'TEXT',
        body: {
          message: textMsg
        }
      }
    })
  });

  const data = await zRes.json().catch(() => ({}));
  if (!zRes.ok || data?.error) {
    const rawMsg = String(data?.message || data?.error || '');
    const subCode = String(data?.subCode || data?.code || '');
    if (zRes.status === 401 && (!secretKey || rawMsg.includes('Secret Key'))) {
      throw new Error(
        'Cole sua Secret Key (sk_live_...) no campo "SECRET KEY / CHAVE DE API DO WORKSPACE" logo acima e clique em Salvar Configurações!'
      );
    }
    if (zRes.status === 422 || subCode.includes('DISCONNECTED')) {
      throw new Error(
        'O canal WhatsApp "Truco" está desconectado no painel da Z-API Omni. Escaneie o QR Code do WhatsApp em app.omni.z-api.io para reconectar o canal.'
      );
    }
    throw new Error(rawMsg || `Falha na Z-API Omni (HTTP ${zRes.status})`);
  }
  return { configured: true, sent: true, response: data };
}

async function approveDepositAndDispatchCapi({
  identifier,
  confirmedAmount = null,
  settings,
  req,
  clientIp,
  userAgent,
  sourceLabel = 'propix_gateway+capi'
}) {
  const result = await db.approveDeposit(identifier, confirmedAmount);
  const dep = result.deposit;
  const user = result.user;
  const purchaseEventId = dep.fb_event_id || `evt_pur_${dep.id}`;

  let capiSent = false;
  if (!result.already_paid) {
    const capiRes = await sendFacebookCapiEvent({
      settings,
      eventName: 'Purchase',
      eventId: purchaseEventId,
      user,
      value: Number(dep.amount),
      currency: 'BRL',
      sourceUrl: req.headers.referer || '',
      clientIp: dep.client_ip || clientIp,
      userAgent: dep.user_agent || userAgent,
      customData: { content_name: 'Deposito PIX Naipe', order_id: dep.pix_txid }
    });
    capiSent = capiRes.sent;
    if (capiSent) await db.markDepositCapiSent(dep.id);

    await db.logPixelEvent({
      eventName: 'Purchase',
      eventId: purchaseEventId,
      userId: user?.id,
      userEmail: user?.email,
      value: Number(dep.amount),
      source: settings.fb_access_token ? sourceLabel : `${sourceLabel}_internal`,
      capiStatus: capiRes.status,
      capiResponse: capiRes.response,
      clientIp: dep.client_ip || clientIp,
      userAgent: dep.user_agent || userAgent
    });
  }

  return {
    ok: true,
    alreadyPaid: result.already_paid,
    deposit: dep,
    user,
    fbEventId: purchaseEventId,
    capiSent
  };
}

module.exports = async function apiHandler(req, res) {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost:3000'}`);
  const pathname = parsedUrl.pathname.replace(/\/+$/, '') || '/api';
  const method = (req.method || 'GET').toUpperCase();
  const clientIp = getClientIp(req);
  const userAgent = req.headers['user-agent'] || '';

  try {
    // ==================== 0. SECRET CODED ADMIN PANEL UI ROUTE ====================
    const SECRET_ADMIN_PATH = process.env.ADMIN_SECRET_PATH || '/painel-np-9x4k82m7q3v5z9w2';
    if (
      method === 'GET' &&
      (pathname === SECRET_ADMIN_PATH ||
        pathname.startsWith(`${SECRET_ADMIN_PATH}/`) ||
        parsedUrl.searchParams.get('__admin_ui') === '1')
    ) {
      const adminViewPath = path.join(__dirname, '..', 'views', 'admin-panel.html');
      const html = fs.readFileSync(adminViewPath, 'utf8');
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow, noarchive'
      });
      return res.end(html);
    }

    // ==================== 1. PUBLIC CONFIG & PIXEL / CAPI TRACKING ====================
    if (method === 'GET' && pathname === '/api/public-config') {
      const settings = await db.getSettings();
      return sendJson(res, 200, {
        platform_name: settings.platform_name || 'Naipe',
        fb_pixel_id: settings.fb_pixel_id || '',
        fb_events_enabled: settings.fb_events_enabled || {},
        pix_gateway_provider: settings.pix_gateway_provider || 'propixbr',
        gateway_configured: getProPixCredentials(settings).isConfigured,
        min_deposit: Number(settings.min_deposit || 20),
        min_withdraw: Number(settings.min_withdraw || 20),
        rollover_target: Number(settings.rollover_target || 10),
        deposit_bonus_pct: Number(settings.deposit_bonus_pct ?? 200),
        bot_win_rate_pct: Number(settings.bot_win_rate_pct ?? 100),
        maintenance_mode: Boolean(settings.maintenance_mode),
        storage_mode: db.getStorageMode()
      });
    }

    if (method === 'POST' && pathname === '/api/track') {
      const body = await parseJsonBody(req);
      const settings = await db.getSettings();
      const sess = requireUserSession(req);
      const user = sess ? await db.getUserById(sess.sub) : null;

      const eventName = String(body.eventName || 'PageView');
      const value = typeof body.value === 'number' ? body.value : undefined;
      const capiRes = await sendFacebookCapiEvent({
        settings,
        eventName,
        eventId: body.eventId,
        user,
        value,
        currency: body.currency || 'BRL',
        sourceUrl: body.sourceUrl || req.headers.referer || '',
        clientIp,
        userAgent,
        fbp: body.fbp || '',
        fbc: body.fbc || '',
        customData: body.customData || {}
      });

      await db.logPixelEvent({
        eventName,
        eventId: capiRes.eventId,
        userId: user?.id || null,
        userEmail: user?.email || '',
        value,
        currency: body.currency || 'BRL',
        source: settings.fb_pixel_id && settings.fb_access_token
          ? 'browser+capi'
          : (settings.fb_pixel_id ? 'browser_only' : 'logged_internal'),
        capiStatus: capiRes.status,
        capiResponse: capiRes.response,
        clientIp,
        userAgent
      });

      return sendJson(res, 200, { ok: true, eventId: capiRes.eventId, capiSent: capiRes.sent });
    }

    // ==================== 1.5 LIVE SITE PRESENCE HEARTBEAT (AO VIVO) ====================
    if (method === 'POST' && pathname === '/api/presence/ping') {
      const body = await parseJsonBody(req);
      const sess = requireUserSession(req);
      const user = sess ? await db.getUserById(sess.sub) : null;
      const stats = await db.recordPresencePing({
        visitorId: body.visitorId || '',
        sessionId: body.sessionId || '',
        userId: user?.id || null,
        userName: user?.name || '',
        userEmail: user?.email || '',
        clientIp,
        userAgent,
        path: body.path || '/'
      });
      return sendJson(res, 200, { ok: true, ...stats });
    }

    if (method === 'POST' && pathname === '/api/presence/leave') {
      const body = await parseJsonBody(req);
      await db.recordPresenceLeave({
        visitorId: body.visitorId || '',
        sessionId: body.sessionId || ''
      });
      return sendJson(res, 200, { ok: true });
    }

    // ==================== 2. PLAYER AUTH & PROFILE ====================
    if (method === 'POST' && pathname === '/api/auth/register') {
      const body = await parseJsonBody(req);
      if (!body.email || !body.name) {
        return sendJson(res, 400, { error: 'Informe seu nome e e-mail.' });
      }
      const cleanCpf = String(body.cpf || '').replace(/\D/g, '');
      const cpfMasked = cleanCpf.length >= 9
        ? `***.${cleanCpf.slice(3, 6)}.${cleanCpf.slice(6, 9)}-**`
        : '***.209.144-**';

      const user = await db.registerUser({
        name: body.name,
        email: body.email,
        password: body.password || '123456',
        phone: body.phone || '',
        cpf: cleanCpf,
        cpfMasked,
        ip: clientIp
      });

      const settings = await db.getSettings();
      const regEventId = body.eventId || `evt_reg_${user.id.slice(0, 8)}_${Date.now()}`;
      const capiRes = await sendFacebookCapiEvent({
        settings,
        eventName: 'CompleteRegistration',
        eventId: regEventId,
        user,
        sourceUrl: req.headers.referer || '',
        clientIp,
        userAgent
      });
      await db.logPixelEvent({
        eventName: 'CompleteRegistration',
        eventId: regEventId,
        userId: user.id,
        userEmail: user.email,
        source: settings.fb_access_token ? 'browser+capi' : 'logged_internal',
        capiStatus: capiRes.status,
        capiResponse: capiRes.response,
        clientIp,
        userAgent
      });

      const token = signToken({ sub: user.id, email: user.email, scope: 'player' });
      return sendJson(res, 201, { token, user, fbEventId: regEventId });
    }

    if (method === 'POST' && pathname === '/api/auth/login') {
      const body = await parseJsonBody(req);
      if (!body.email || !body.password) {
        return sendJson(res, 400, { error: 'Informe seu e-mail e senha.' });
      }
      const user = await db.loginUser({
        email: body.email,
        password: body.password || '',
        isGoogle: false,
        name: body.name || '',
        ip: clientIp
      });
      if (!user) {
        return sendJson(res, 401, { error: 'E-mail ou senha inválidos.' });
      }
      const activity = await db.getUserActivity(user.id);
      const token = signToken({ sub: user.id, email: user.email, scope: 'player' });
      return sendJson(res, 200, { token, user, ...activity });
    }

    if (method === 'GET' && pathname === '/api/me') {
      const sess = requireUserSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Sessão inválida.' });
      const user = await db.getUserById(sess.sub);
      if (!user) return sendJson(res, 404, { error: 'Usuário não encontrado.' });
      await db.touchUserSeen(user.id, clientIp);
      const activity = await db.getUserActivity(user.id);
      return sendJson(res, 200, { user, ...activity });
    }

    if (method === 'PATCH' && pathname === '/api/me') {
      const sess = requireUserSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Sessão inválida.' });
      const body = await parseJsonBody(req);
      const user = await db.updateUserProfile(sess.sub, body);
      return sendJson(res, 200, { user });
    }

    if (method === 'POST' && pathname === '/api/phone/send-code') {
      const sess = requireUserSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Faça login para confirmar seu celular.' });
      const body = await parseJsonBody(req);
      let user = await db.getUserById(sess.sub);
      if (!user) return sendJson(res, 404, { error: 'Usuário não encontrado.' });

      if (body.phone && String(body.phone).trim()) {
        user = await db.updateUserProfile(sess.sub, { phone: String(body.phone).trim() });
      }

      const settings = await db.getSettings();
      const otpCode = String(crypto.randomInt(100000, 999999));
      const expiresIso = new Date(Date.now() + 10 * 60 * 1000).toISOString();

      await db.saveUserPhoneOtp(sess.sub, hashOtpCode(otpCode), expiresIso);
      await sendZapiWhatsappOtp({ settings, phone: user.phone, code: otpCode });

      return sendJson(res, 200, { ok: true, mode: 'zapi', phone: user.phone });
    }

    if (method === 'POST' && pathname === '/api/phone/verify-code') {
      const sess = requireUserSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Sessão inválida.' });
      const body = await parseJsonBody(req);
      const code = String(body.code || '').replace(/\D/g, '');
      if (code.length !== 6) {
        return sendJson(res, 400, { error: 'Digite o código de 6 dígitos.' });
      }

      const user = await db.getUserById(sess.sub);
      if (!user) return sendJson(res, 404, { error: 'Usuário não encontrado.' });

      if (!user.phone_otp_hash) {
        return sendJson(res, 400, { error: 'Toque em "Enviar código" primeiro para receber o código no seu WhatsApp.' });
      }
      if (user.phone_otp_expires_at && new Date(user.phone_otp_expires_at).getTime() < Date.now()) {
        return sendJson(res, 400, { error: 'Código expirado. Toque em "Reenviar código" para receber um novo.' });
      }
      if (hashOtpCode(code) !== user.phone_otp_hash) {
        return sendJson(res, 400, { error: 'Código incorreto. Confira os 6 dígitos enviados no seu WhatsApp.' });
      }

      const updated = await db.confirmUserPhone(sess.sub);
      return sendJson(res, 200, { ok: true, user: updated });
    }

    // ==================== 3. PLAYER PIX DEPOSITS (PROPIXBR GATEWAY) & WITHDRAWALS ====================
    if (method === 'POST' && pathname === '/api/deposits') {
      const sess = requireUserSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Faça login para depositar.' });
      const body = await parseJsonBody(req);
      const settings = await db.getSettings();
      const amount = Number(Number(body.amount || 0).toFixed(2));
      if (amount < Number(settings.min_deposit || 20)) {
        return sendJson(res, 400, { error: `Depósito mínimo é R$ ${settings.min_deposit}.` });
      }

      const user = await db.getUserById(sess.sub);
      if (!user) return sendJson(res, 404, { error: 'Usuário não encontrado.' });

      // Cria cobrança PIX real diretamente na Gateway ProPixBR (sem PIX fake/teste)
      const gwCharge = await createProPixDeposit({
        settings,
        amount,
        description: `Recarga PIX ${settings.platform_name || 'Naipe'} - ${user.nickname || user.name}`,
        payerName: user.name,
        payerDocument: user.cpf || '',
        userSeed: user.id || user.email
      });

      const pixTxid = gwCharge.transactionId;
      const pixPayload = gwCharge.copyPaste;
      const qrcodeUrl = gwCharge.qrcodeUrl || '';
      const fbEventId = body.eventId || `evt_pix_${pixTxid}`;

      const deposit = await db.createDeposit({
        userId: sess.sub,
        amount,
        pixTxid,
        pixPayload,
        qrcodeUrl,
        fbEventId,
        clientIp,
        userAgent
      });

      const capiRes = await sendFacebookCapiEvent({
        settings,
        eventName: 'InitiateCheckout',
        eventId: `ic_${pixTxid}`,
        user,
        value: amount,
        currency: 'BRL',
        sourceUrl: req.headers.referer || '',
        clientIp,
        userAgent
      });
      await db.logPixelEvent({
        eventName: 'InitiateCheckout',
        eventId: `ic_${pixTxid}`,
        userId: user?.id,
        userEmail: user?.email,
        value: amount,
        source: settings.fb_access_token ? 'browser+capi' : 'logged_internal',
        capiStatus: capiRes.status,
        capiResponse: capiRes.response,
        clientIp,
        userAgent
      });

      return sendJson(res, 201, { deposit, fbEventId });
    }

    // Polling automático em tempo real da tela de QR Code PIX do jogador (consulta no banco + /api/v1/check da ProPixBR)
    if (method === 'GET' && pathname === '/api/deposits/status') {
      const sess = requireUserSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Sessão inválida.' });

      const idOrTxid = parsedUrl.searchParams.get('id') || parsedUrl.searchParams.get('txid') || '';
      if (!idOrTxid) return sendJson(res, 400, { error: 'Identificador do depósito ausente.' });

      const dep = await db.getDepositByIdOrTxid(idOrTxid);
      if (!dep || dep.user_id !== sess.sub) {
        return sendJson(res, 404, { error: 'Depósito não encontrado.' });
      }

      if (dep.status === 'paid') {
        const freshUser = await db.getUserById(sess.sub);
        return sendJson(res, 200, {
          ok: true,
          status: 'paid',
          deposit: dep,
          user: freshUser,
          fbEventId: dep.fb_event_id || `evt_pur_${dep.id}`
        });
      }

      if (dep.status === 'pending') {
        const settings = await db.getSettings();
        if (getProPixCredentials(settings).isConfigured && dep.pix_txid) {
          try {
            const checkRes = await checkProPixTransaction({
              settings,
              transactionId: dep.pix_txid
            });
            if (checkRes.isPaid) {
              const approved = await approveDepositAndDispatchCapi({
                identifier: dep.id,
                confirmedAmount: checkRes.amount || dep.amount,
                settings,
                req,
                clientIp,
                userAgent,
                sourceLabel: 'propix_api_check+capi'
              });
              return sendJson(res, 200, {
                ok: true,
                status: 'paid',
                deposit: approved.deposit,
                user: approved.user,
                fbEventId: approved.fbEventId
              });
            }
            if (checkRes.isFailed) {
              const cancelled = await db.cancelDeposit(dep.id);
              return sendJson(res, 200, {
                ok: true,
                status: 'cancelled',
                deposit: cancelled || { ...dep, status: 'cancelled' }
              });
            }
          } catch {
            // Mantém aguardando caso a consulta momentânea oscile; o webhook continuará ativo
          }
        }
      }

      return sendJson(res, 200, { ok: true, status: dep.status, deposit: dep });
    }

    // Bloqueio explícito de confirmação manual de teste pelo navegador do cliente
    if (method === 'POST' && pathname === '/api/deposits/confirm') {
      return sendJson(res, 403, {
        error: 'Modo PIX de teste desativado. Os pagamentos são creditados automaticamente via API/Webhook da Gateway ProPixBR.'
      });
    }

    // Webhook Oficial da Gateway ProPixBR (aceita /api/webhooks/propix e /api/webhooks/pix)
    if (method === 'POST' && (pathname === '/api/webhooks/propix' || pathname === '/api/webhooks/pix')) {
      const body = await parseJsonBody(req);
      const settings = await db.getSettings();

      // Se um segredo opcional de header estiver preenchido E for enviado na requisição, valida-o
      const providedSecret = req.headers['x-webhook-secret'] || body.webhook_secret || '';
      if (providedSecret && settings.pix_webhook_secret && providedSecret !== settings.pix_webhook_secret) {
        return sendJson(res, 403, { error: 'Assinatura de webhook inválida.' });
      }

      // Ignora webhooks de saque (cash-out) retornando 200 OK para a ProPixBR
      const txType = String(body.transactionType || body.type || '').toLowerCase();
      if (txType && (txType.includes('saque') || txType.includes('withdraw') || txType.includes('out'))) {
        return sendJson(res, 200, { ok: true, ignored: 'cashout_event' });
      }

      const txIdentifier = String(
        body.transactionId ||
        body.txid ||
        body.depositId ||
        body.id ||
        body.data?.transactionId ||
        ''
      ).trim();

      // Resposta 200 OK para pings de teste de URL no painel da ProPixBR
      if (!txIdentifier) {
        return sendJson(res, 200, { ok: true, webhook: 'active', provider: 'propixbr' });
      }

      const dep = await db.getDepositByIdOrTxid(txIdentifier);
      if (!dep) {
        return sendJson(res, 200, { ok: true, received: true, matched: false, transactionId: txIdentifier });
      }

      if (dep.status === 'paid') {
        return sendJson(res, 200, { ok: true, alreadyPaid: true, transactionId: dep.pix_txid });
      }

      const webhookStatus = normalizeProPixStatus(body.status || body.state || body.situacao || body.data?.status);
      const rawWebhookAmount = body.value ?? body.amount ?? body.valorOriginal ?? body.data?.value ?? body.data?.amount;
      let confirmedAmount = rawWebhookAmount !== undefined && rawWebhookAmount !== null && Number(rawWebhookAmount) > 0
        ? Number(Number(rawWebhookAmount).toFixed(2))
        : Number(dep.amount);

      let isVerifiedPaid = false;
      let isVerifiedFailed = false;

      // Recomendação oficial ProPixBR: confirmar estado e valor no endpoint /api/v1/check antes de liberar o saldo
      if (getProPixCredentials(settings).isConfigured && dep.pix_txid) {
        try {
          const checkRes = await checkProPixTransaction({
            settings,
            transactionId: dep.pix_txid
          });
          isVerifiedPaid = checkRes.isPaid;
          isVerifiedFailed = checkRes.isFailed;
          if (checkRes.amount && checkRes.amount > 0) {
            confirmedAmount = checkRes.amount;
          }
        } catch {
          // Fallback para o status do payload caso a API de consulta esteja temporariamente indisponível
          isVerifiedPaid = webhookStatus.isPaid;
          isVerifiedFailed = webhookStatus.isFailed;
        }
      } else {
        isVerifiedPaid = webhookStatus.isPaid;
        isVerifiedFailed = webhookStatus.isFailed;
      }

      if (isVerifiedPaid) {
        const approved = await approveDepositAndDispatchCapi({
          identifier: dep.id,
          confirmedAmount,
          settings,
          req,
          clientIp,
          userAgent,
          sourceLabel: 'propix_webhook+capi'
        });
        return sendJson(res, 200, approved);
      }

      if (isVerifiedFailed) {
        await db.cancelDeposit(dep.id);
        return sendJson(res, 200, { ok: true, status: 'cancelled', transactionId: dep.pix_txid });
      }

      return sendJson(res, 200, { ok: true, status: 'pending', transactionId: dep.pix_txid });
    }

    if (method === 'POST' && pathname === '/api/withdrawals') {
      const sess = requireUserSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Faça login para solicitar saque.' });
      const body = await parseJsonBody(req);
      const pixKey = String(body.pixKey || '').trim();
      const pixKeyType = pixKey.toLowerCase().startsWith('celular') ? 'CELULAR' : 'CPF';
      const result = await db.requestWithdrawal({
        userId: sess.sub,
        amount: Number(body.amount || 0),
        pixKey,
        pixKeyType
      });
      return sendJson(res, 201, result);
    }

    // ==================== 4. CLIENT GAMEPLAY / MATCHES ====================
    if (method === 'POST' && pathname === '/api/matches/start') {
      const sess = requireUserSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Sessão expirada.' });
      const body = await parseJsonBody(req);
      const [result, settings] = await Promise.all([
        db.startMatch({
          userId: sess.sub,
          matchCode: body.matchCode || `#NP-${Math.floor(1000 + Math.random() * 9000)}`,
          gameId: body.gameId,
          gameTitle: body.gameTitle,
          mode: body.mode || 'SOLO',
          opponent: body.opponent,
          entry: Number(body.entry || 0),
          fee: Number(body.fee || 0),
          netPrize: Number(body.netPrize || 0),
          seedHash: body.seedHash || ''
        }),
        db.getSettings().catch(() => ({ bot_win_rate_pct: 100 }))
      ]);
      return sendJson(res, 201, {
        ...result,
        bot_win_rate_pct: Number(settings?.bot_win_rate_pct ?? 100)
      });
    }

    if (method === 'POST' && pathname === '/api/matches/finish') {
      const sess = requireUserSession(req);
      if (!sess) return sendJson(res, 401, { error: 'Sessão expirada.' });
      const body = await parseJsonBody(req);
      if (!body.matchId) return sendJson(res, 400, { error: 'matchId obrigatório.' });
      const settings = await db.getSettings().catch(() => ({ bot_win_rate_pct: 100 }));
      const botWinRate = Number(settings?.bot_win_rate_pct ?? 100);
      const enforcedDidWin = botWinRate >= 100 ? false : Boolean(body.didWin);
      const result = await db.finishMatch({
        matchId: body.matchId,
        didWin: enforcedDidWin,
        finalScore: body.finalScore || '',
        movesLog: Array.isArray(body.movesLog) ? body.movesLog : []
      });
      return sendJson(res, 200, result);
    }

    // ==================== 5. ADMIN PANEL ROUTES (/api/admin/*) ====================
    if (method === 'POST' && pathname === '/api/admin/login') {
      const body = await parseJsonBody(req);
      const admin = await db.adminLogin(body.email || '', body.password || '');
      if (!admin) {
        return sendJson(res, 401, { error: 'Credenciais administrativas inválidas.' });
      }
      const token = signToken({ sub: admin.id, email: admin.email, role: admin.role, scope: 'admin' });
      return sendJson(res, 200, { token, admin });
    }

    // All endpoints below require valid Admin JWT
    if (pathname.startsWith('/api/admin/')) {
      const adminSess = requireAdminSession(req);
      if (!adminSess) {
        return sendJson(res, 401, { error: 'Acesso restrito ao administrador.' });
      }

      if (method === 'GET' && pathname === '/api/admin/overview') {
        const overview = await db.getAdminOverview();
        return sendJson(res, 200, overview);
      }

      if (method === 'POST' && pathname === '/api/admin/reset-data') {
        const resetRes = await db.resetAdminData();
        return sendJson(res, 200, resetRes);
      }

      if (method === 'GET' && pathname === '/api/admin/settings') {
        const settings = await db.getSettings();
        return sendJson(res, 200, {
          settings,
          storage_mode: db.getStorageMode(),
          storage_status: db.getStorageStatus()
        });
      }

      if (method === 'PUT' && pathname === '/api/admin/settings') {
        const body = await parseJsonBody(req);
        const settings = await db.updateSettings(body);
        return sendJson(res, 200, { ok: true, settings });
      }

      if (method === 'POST' && pathname === '/api/admin/password') {
        const body = await parseJsonBody(req);
        if (!body.newPassword || String(body.newPassword).length < 6) {
          return sendJson(res, 400, { error: 'A nova senha deve ter ao menos 6 caracteres.' });
        }
        await db.adminChangePassword(adminSess.sub, body.newPassword);
        return sendJson(res, 200, { ok: true });
      }

      if (method === 'POST' && pathname === '/api/admin/gateway/test') {
        const body = await parseJsonBody(req);
        const currentSettings = await db.getSettings();
        const merged = {
          ...currentSettings,
          propix_base_url: body.propix_base_url !== undefined ? body.propix_base_url : currentSettings.propix_base_url,
          propix_client_id: body.propix_client_id !== undefined ? body.propix_client_id : currentSettings.propix_client_id,
          propix_client_secret: body.propix_client_secret !== undefined ? body.propix_client_secret : currentSettings.propix_client_secret
        };
        const balanceData = await getProPixBalance({ settings: merged });
        return sendJson(res, 200, { ok: true, provider: 'propixbr', balance: balanceData });
      }

      if (method === 'POST' && pathname === '/api/admin/zapi/test') {
        const body = await parseJsonBody(req);
        const currentSettings = await db.getSettings();
        const typedInstance = String(body.zapi_instance_id || '').trim();
        const typedToken = String(body.zapi_token || '').trim();
        const typedSecret = String(body.zapi_client_token || '').trim();

        // Se o admin digitou/colou chaves na tela antes de clicar em Testar, já salva no banco automaticamente
        if (typedInstance || typedToken || typedSecret) {
          const patch = {};
          if (typedInstance) patch.zapi_instance_id = typedInstance;
          if (typedToken) patch.zapi_token = typedToken;
          if (typedSecret) patch.zapi_client_token = typedSecret;
          await db.updateSettings(patch);
        }

        const merged = {
          ...currentSettings,
          zapi_instance_id: typedInstance || currentSettings.zapi_instance_id,
          zapi_token: typedToken || currentSettings.zapi_token,
          zapi_client_token: typedSecret || currentSettings.zapi_client_token
        };
        const result = await sendZapiWhatsappOtp({
          settings: merged,
          phone: body.phone || '',
          code: String(crypto.randomInt(100000, 999999))
        });
        if (!result.configured) {
          return sendJson(res, 400, { error: 'Preencha o ID do Canal e a Secret Key da Z-API primeiro.' });
        }
        return sendJson(res, 200, { ok: true, ...result });
      }

      if (method === 'POST' && pathname === '/api/admin/pixel/test') {
        const body = await parseJsonBody(req);
        const currentSettings = await db.getSettings();
        const mergedSettings = {
          ...currentSettings,
          fb_pixel_id: body.fb_pixel_id !== undefined ? body.fb_pixel_id : currentSettings.fb_pixel_id,
          fb_access_token: body.fb_access_token !== undefined ? body.fb_access_token : currentSettings.fb_access_token,
          fb_test_event_code: body.fb_test_event_code !== undefined ? body.fb_test_event_code : currentSettings.fb_test_event_code
        };
        const eventName = body.eventName || 'Purchase';
        const testVal = eventName === 'Purchase' ? 50.0 : undefined;

        const capiRes = await sendFacebookCapiEvent({
          settings: mergedSettings,
          eventName,
          eventId: `test_admin_${Date.now()}`,
          user: { id: adminSess.sub, email: adminSess.email, name: 'Teste Admin' },
          value: testVal,
          currency: 'BRL',
          sourceUrl: req.headers.referer || 'https://naipe.vercel.app/',
          clientIp,
          userAgent,
          forceSend: true
        });

        await db.logPixelEvent({
          eventName: `${eventName} (Teste)`,
          eventId: capiRes.eventId,
          userEmail: adminSess.email,
          value: testVal,
          source: 'admin_test_capi',
          capiStatus: capiRes.status,
          capiResponse: capiRes.response,
          clientIp,
          userAgent
        });

        return sendJson(res, 200, capiRes);
      }

      if (method === 'GET' && pathname === '/api/admin/pixel-logs') {
        const logs = await db.listPixelLogs();
        return sendJson(res, 200, { logs });
      }

      if (method === 'GET' && pathname === '/api/admin/matches') {
        const matches = await db.listMatches({
          gameId: parsedUrl.searchParams.get('game_id') || '',
          result: parsedUrl.searchParams.get('result') || '',
          search: parsedUrl.searchParams.get('search') || ''
        });
        return sendJson(res, 200, { matches });
      }

      if (method === 'GET' && pathname === '/api/admin/deposits') {
        const deposits = await db.listDeposits({
          status: parsedUrl.searchParams.get('status') || '',
          search: parsedUrl.searchParams.get('search') || ''
        });
        return sendJson(res, 200, { deposits });
      }

      if (method === 'POST' && pathname === '/api/admin/deposits/action') {
        const body = await parseJsonBody(req);
        if (!body.depositId) return sendJson(res, 400, { error: 'depositId obrigatório.' });
        if (body.action === 'approve') {
          const result = await db.approveDeposit(body.depositId);
          const settings = await db.getSettings();
          if (!result.already_paid) {
            const eventId = result.deposit.fb_event_id || `evt_pur_${result.deposit.id}`;
            const capiRes = await sendFacebookCapiEvent({
              settings,
              eventName: 'Purchase',
              eventId,
              user: result.user,
              value: Number(result.deposit.amount),
              currency: 'BRL',
              clientIp: result.deposit.client_ip || clientIp,
              userAgent: result.deposit.user_agent || userAgent
            });
            if (capiRes.sent) await db.markDepositCapiSent(result.deposit.id);
            await db.logPixelEvent({
              eventName: 'Purchase',
              eventId,
              userId: result.user?.id,
              userEmail: result.user?.email,
              value: Number(result.deposit.amount),
              source: 'admin_manual_approve+capi',
              capiStatus: capiRes.status,
              capiResponse: capiRes.response,
              clientIp
            });
          }
          return sendJson(res, 200, { ok: true, ...result });
        }
        if (body.action === 'cancel') {
          const deposit = await db.cancelDeposit(body.depositId);
          return sendJson(res, 200, { ok: true, deposit });
        }
        return sendJson(res, 400, { error: 'Ação inválida.' });
      }

      if (method === 'GET' && pathname === '/api/admin/withdrawals') {
        const withdrawals = await db.listWithdrawals({
          status: parsedUrl.searchParams.get('status') || ''
        });
        return sendJson(res, 200, { withdrawals });
      }

      if (method === 'POST' && pathname === '/api/admin/withdrawals/action') {
        const body = await parseJsonBody(req);
        if (!body.withdrawalId || !['paid', 'rejected'].includes(body.action)) {
          return sendJson(res, 400, { error: 'Parâmetros inválidos.' });
        }
        let finalNote = body.note || '';
        if (body.action === 'paid') {
          const settings = await db.getSettings();
          if ((body.payViaGateway || settings.propix_auto_withdraw) && getProPixCredentials(settings).isConfigured) {
            const wRow = await db.getWithdrawalById(body.withdrawalId);
            if (wRow && wRow.status === 'pending') {
              let realKey = wRow.pix_key || '';
              if (realKey.includes('*') && wRow.users) {
                realKey = wRow.pix_key_type === 'CELULAR'
                  ? normalizeBrazilPhone(wRow.users.phone)
                  : String(wRow.users.cpf || '').replace(/\D/g, '') || realKey;
              }
              const gwOut = await createProPixWithdraw({
                settings,
                amount: wRow.amount,
                pixKey: realKey,
                pixKeyType: wRow.pix_key_type || 'CPF',
                description: `Saque PIX Naipe #${String(wRow.id).slice(0, 8)}`
              });
              const gwTxId = gwOut?.transactionId || gwOut?.id || '';
              finalNote = gwTxId ? `Pago via ProPixBR (${gwTxId})` : 'Pago via Gateway ProPixBR';
            }
          }
        }
        const result = await db.processWithdrawal(body.withdrawalId, body.action, finalNote);
        return sendJson(res, 200, { ok: true, ...result });
      }

      if (method === 'GET' && pathname === '/api/admin/users') {
        const users = await db.listUsers({
          search: parsedUrl.searchParams.get('search') || ''
        });
        return sendJson(res, 200, { users });
      }

      if (method === 'GET' && pathname === '/api/admin/users/detail') {
        const userId = parsedUrl.searchParams.get('user_id') || '';
        const user = await db.getUserById(userId);
        if (!user) return sendJson(res, 404, { error: 'Cliente não encontrado.' });
        const activity = await db.getUserActivity(userId);
        return sendJson(res, 200, { user, ...activity });
      }

      if (method === 'POST' && pathname === '/api/admin/users/adjust-balance') {
        const body = await parseJsonBody(req);
        const user = await db.adminAdjustBalance({
          userId: body.userId,
          delta: Number(body.delta || 0),
          isBonus: Boolean(body.isBonus),
          reason: body.reason || ''
        });
        return sendJson(res, 200, { ok: true, user });
      }

      if (method === 'POST' && pathname === '/api/admin/users/toggle-block') {
        const body = await parseJsonBody(req);
        const user = await db.adminToggleBlockUser(body.userId, Boolean(body.isBlocked));
        return sendJson(res, 200, { ok: true, user });
      }

      if (method === 'GET' && pathname === '/api/admin/sql') {
        const sqlPath = path.join(__dirname, '..', 'supabase', 'schema.sql');
        const sqlText = fs.existsSync(sqlPath)
          ? fs.readFileSync(sqlPath, 'utf8')
          : '-- Arquivo supabase/schema.sql não encontrado.';
        return sendJson(res, 200, { sql: sqlText });
      }
    }

    return sendJson(res, 404, { error: `Rota não encontrada: ${method} ${pathname}` });
  } catch (err) {
    return sendJson(res, err.status || 500, {
      error: err.message || 'Erro interno no servidor Naipe.'
    });
  }
};
