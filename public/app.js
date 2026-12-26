// ==================== EXACT NAIPE GAME & TICKET DATA ====================
const TICKET_THEMES = {
  beige: {
    baseTop: '#E7D4B5',
    baseBottom: '#ECD9BB',
    dotColor: '#B89F7A',
    dotOpacity: 0.34
  },
  green: {
    baseTop: '#389470',
    baseBottom: '#3E9B75',
    dotColor: '#134E3D',
    dotOpacity: 0.62
  },
  gold: {
    baseTop: '#CEA357',
    baseBottom: '#CFA354',
    dotColor: '#986E27',
    dotOpacity: 0.34
  },
  teal: {
    baseTop: '#389594',
    baseBottom: '#3D9B9A',
    dotColor: '#0E4850',
    dotOpacity: 0.62
  },
  blue: {
    baseTop: '#6E8EC2',
    baseBottom: '#7191C4',
    dotColor: '#1D3A77',
    dotOpacity: 0.58
  }
};

const GAMES_DATA = [
  {
    id: 'truco-paulista',
    title: 'Truco Paulista',
    icon: '#icon-truco-paulista',
    hasModes: true,
    activeMode: 'solo',
    tickets: [
      { value: '0', cents: ',25', amount: 0.25, fee: '0,03', feeNum: 0.03, theme: 'beige', soloPlayers: 18, arenaPlayers: 12 },
      { value: '1', cents: ',00', amount: 1.0, fee: '0,07', feeNum: 0.07, theme: 'beige', soloPlayers: 15, arenaPlayers: 10 },
      { value: '2', cents: ',00', amount: 2.0, fee: '0,14', feeNum: 0.14, theme: 'beige', soloPlayers: 31, arenaPlayers: 24 },
      { value: '5', cents: ',00', amount: 5.0, fee: '0,35', feeNum: 0.35, theme: 'beige', soloPlayers: 27, arenaPlayers: 18 },
      { value: '10', cents: ',00', amount: 10.0, fee: '0,70', feeNum: 0.7, theme: 'beige', soloPlayers: 29, arenaPlayers: 16 },
      { value: '25', cents: ',00', amount: 25.0, fee: '1,75', feeNum: 1.75, theme: 'beige', soloPlayers: 19, arenaPlayers: 12 },
      { value: '50', cents: ',00', amount: 50.0, fee: '3,50', feeNum: 3.5, theme: 'green', soloPlayers: 24, arenaPlayers: 16 },
      { value: '100', cents: ',00', amount: 100.0, fee: '7,00', feeNum: 7.0, theme: 'gold', soloPlayers: 14, arenaPlayers: 8 },
      { value: '200', cents: ',00', amount: 200.0, fee: '14,00', feeNum: 14.0, theme: 'teal', soloPlayers: 7, arenaPlayers: 4 },
      { value: '500', cents: ',00', amount: 500.0, fee: '25,00', feeNum: 25.0, theme: 'blue', soloPlayers: 4, arenaPlayers: 2 },
      { value: '1K', cents: '', amount: 1000.0, fee: '50,00', feeNum: 50.0, theme: 'blue', soloPlayers: 2, arenaPlayers: 2 },
      { value: '2K', cents: '', amount: 2000.0, fee: '100,00', feeNum: 100.0, theme: 'blue', soloPlayers: 1, arenaPlayers: 0 }
    ]
  },
  {
    id: 'truco-mineiro',
    title: 'Truco Mineiro',
    icon: '#icon-truco-mineiro',
    hasModes: true,
    activeMode: 'solo',
    tickets: [
      { value: '0', cents: ',25', amount: 0.25, fee: '0,03', feeNum: 0.03, theme: 'beige', soloPlayers: 13, arenaPlayers: 8 },
      { value: '1', cents: ',00', amount: 1.0, fee: '0,07', feeNum: 0.07, theme: 'beige', soloPlayers: 6, arenaPlayers: 4 },
      { value: '2', cents: ',00', amount: 2.0, fee: '0,14', feeNum: 0.14, theme: 'beige', soloPlayers: 22, arenaPlayers: 16 },
      { value: '5', cents: ',00', amount: 5.0, fee: '0,35', feeNum: 0.35, theme: 'beige', soloPlayers: 19, arenaPlayers: 12 },
      { value: '10', cents: ',00', amount: 10.0, fee: '0,70', feeNum: 0.7, theme: 'beige', soloPlayers: 20, arenaPlayers: 14 },
      { value: '25', cents: ',00', amount: 25.0, fee: '1,75', feeNum: 1.75, theme: 'beige', soloPlayers: 13, arenaPlayers: 8 },
      { value: '50', cents: ',00', amount: 50.0, fee: '3,50', feeNum: 3.5, theme: 'green', soloPlayers: 2, arenaPlayers: 4 },
      { value: '100', cents: ',00', amount: 100.0, fee: '7,00', feeNum: 7.0, theme: 'gold', soloPlayers: 2, arenaPlayers: 2 },
      { value: '200', cents: ',00', amount: 200.0, fee: '14,00', feeNum: 14.0, theme: 'teal', soloPlayers: 1, arenaPlayers: 0 },
      { value: '500', cents: ',00', amount: 500.0, fee: '25,00', feeNum: 25.0, theme: 'blue', soloPlayers: 0, arenaPlayers: 0 },
      { value: '1K', cents: '', amount: 1000.0, fee: '50,00', feeNum: 50.0, theme: 'blue', soloPlayers: 1, arenaPlayers: 0 },
      { value: '2K', cents: '', amount: 2000.0, fee: '100,00', feeNum: 100.0, theme: 'blue', soloPlayers: 0, arenaPlayers: 0 }
    ]
  },
  {
    id: 'cacheta',
    title: 'Cacheta',
    icon: '#icon-cacheta',
    hasModes: false,
    activeMode: 'solo',
    tickets: [
      { value: '2', cents: ',00', amount: 2.0, fee: '0,14', feeNum: 0.14, theme: 'beige', soloPlayers: 67 },
      { value: '5', cents: ',00', amount: 5.0, fee: '0,35', feeNum: 0.35, theme: 'beige', soloPlayers: 30 },
      { value: '10', cents: ',00', amount: 10.0, fee: '0,70', feeNum: 0.7, theme: 'beige', soloPlayers: 32 },
      { value: '25', cents: ',00', amount: 25.0, fee: '1,75', feeNum: 1.75, theme: 'beige', soloPlayers: 8 },
      { value: '50', cents: ',00', amount: 50.0, fee: '3,50', feeNum: 3.5, theme: 'green', soloPlayers: 3 },
      { value: '100', cents: ',00', amount: 100.0, fee: '7,00', feeNum: 7.0, theme: 'gold', soloPlayers: 0 },
      { value: '200', cents: ',00', amount: 200.0, fee: '14,00', feeNum: 14.0, theme: 'teal', soloPlayers: 4 },
      { value: '500', cents: ',00', amount: 500.0, fee: '25,00', feeNum: 25.0, theme: 'blue', soloPlayers: 1 },
      { value: '1K', cents: '', amount: 1000.0, fee: '50,00', feeNum: 50.0, theme: 'blue', soloPlayers: 1 }
    ]
  },
  {
    id: 'domino',
    title: 'Dominó',
    icon: '#icon-domino',
    hasModes: false,
    activeMode: 'solo',
    tickets: [
      { value: '0', cents: ',25', amount: 0.25, fee: '0,03', feeNum: 0.03, theme: 'beige', soloPlayers: 11, arenaPlayers: 6 },
      { value: '1', cents: ',00', amount: 1.0, fee: '0,07', feeNum: 0.07, theme: 'beige', soloPlayers: 14, arenaPlayers: 8 },
      { value: '2', cents: ',00', amount: 2.0, fee: '0,14', feeNum: 0.14, theme: 'beige', soloPlayers: 25, arenaPlayers: 14 },
      { value: '5', cents: ',00', amount: 5.0, fee: '0,35', feeNum: 0.35, theme: 'beige', soloPlayers: 17, arenaPlayers: 10 },
      { value: '10', cents: ',00', amount: 10.0, fee: '0,70', feeNum: 0.7, theme: 'beige', soloPlayers: 12, arenaPlayers: 8 },
      { value: '25', cents: ',00', amount: 25.0, fee: '1,75', feeNum: 1.75, theme: 'beige', soloPlayers: 6, arenaPlayers: 4 },
      { value: '50', cents: ',00', amount: 50.0, fee: '3,50', feeNum: 3.5, theme: 'green', soloPlayers: 5, arenaPlayers: 2 },
      { value: '100', cents: ',00', amount: 100.0, fee: '7,00', feeNum: 7.0, theme: 'gold', soloPlayers: 2, arenaPlayers: 0 },
      { value: '200', cents: ',00', amount: 200.0, fee: '14,00', feeNum: 14.0, theme: 'teal', soloPlayers: 1, arenaPlayers: 0 }
    ]
  }
];

// ==================== EXACT SCALLOPED TICKET PATH + HALFTONE SVG CACHE ====================
// Builds the 11-notch postage-stamp top & bottom edges + side semicircular notches at y=114
function buildTicketPath() {
  const W = 138;
  const H = 190;
  const notches = 11;
  const notchR = 4.65;
  const notchDiam = notchR * 2;
  const tipW = (W - notches * notchDiam) / (notches + 1); // ~2.2px rounded stamp tip between 11 semicircular bites
  const sideNotchY = 114; // 60% down
  const sideNotchR = 8.4;

  let d = `M 0 0`;
  let x = 0;
  // Top scalloped edge (left -> right)
  for (let i = 0; i < notches; i++) {
    x += tipW;
    d += ` L ${x.toFixed(2)} 0`;
    const nextX = x + notchDiam;
    d += ` A ${notchR} ${notchR} 0 0 0 ${nextX.toFixed(2)} 0`;
    x = nextX;
  }
  d += ` L ${W} 0`;

  // Right vertical edge with inward semicircular punch-out at y = 114
  d += ` L ${W} ${(sideNotchY - sideNotchR).toFixed(2)}`;
  d += ` A ${sideNotchR} ${sideNotchR} 0 0 0 ${W} ${(sideNotchY + sideNotchR).toFixed(2)}`;
  d += ` L ${W} ${H}`;

  // Bottom scalloped edge (right -> left)
  x = W;
  for (let i = 0; i < notches; i++) {
    x -= tipW;
    d += ` L ${x.toFixed(2)} ${H}`;
    const nextX = x - notchDiam;
    d += ` A ${notchR} ${notchR} 0 0 0 ${nextX.toFixed(2)} ${H}`;
    x = nextX;
  }
  d += ` L 0 ${H}`;

  // Left vertical edge with inward semicircular punch-out at y = 114
  d += ` L 0 ${(sideNotchY + sideNotchR).toFixed(2)}`;
  d += ` A ${sideNotchR} ${sideNotchR} 0 0 0 0 ${(sideNotchY - sideNotchR).toFixed(2)}`;
  d += ` Z`;
  return d;
}

const TICKET_PATH_D = buildTicketPath();
const SVG_TICKET_CACHE = {};

function getTicketSvgMarkup(themeKey) {
  if (SVG_TICKET_CACHE[themeKey]) return SVG_TICKET_CACHE[themeKey];

  const t = TICKET_THEMES[themeKey];
  const clipId = `ticket-clip-${themeKey}`;
  const gradId = `ticket-grad-${themeKey}`;

  // Staggered honeycomb halftone circle matrix tapering smoothly from y=3 down to y=88
  let circles = '';
  const rowStep = 4.8;
  const colStep = 5.6;
  let rowIndex = 0;

  for (let y = 3.0; y <= 88; y += rowStep) {
    const progress = (y - 3.0) / 85.0; // 0 at top -> 1 at middle
    const r = 2.45 * Math.pow(1 - progress, 1.15) + 0.3;
    const offset = (rowIndex % 2 === 1) ? colStep / 2 : 0;

    for (let x = -2 + offset; x <= 141; x += colStep) {
      circles += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${t.dotColor}" fill-opacity="${t.dotOpacity}" />`;
    }
    rowIndex++;
  }

  const svg = `
    <svg class="ticket-bg-svg" viewBox="0 0 138 190" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="${clipId}">
          <path d="${TICKET_PATH_D}" />
        </clipPath>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${t.baseTop}" />
          <stop offset="55%" stop-color="${t.baseBottom}" />
          <stop offset="100%" stop-color="${t.baseBottom}" />
        </linearGradient>
      </defs>
      <g clip-path="url(#${clipId})">
        <rect x="0" y="0" width="138" height="190" fill="url(#${gradId})" />
        ${circles}
      </g>
    </svg>
  `;

  SVG_TICKET_CACHE[themeKey] = svg;
  return svg;
}

// ==================== APPLICATION STATE ====================
const state = {
  activeFilter: 'all',
  activeTab: 'jogar',
  torneiosSubTab: 'abertas', // 'abertas' | 'aovivo' | 'historico'
  rankingPage: 1, // 1 (1..10) | 2 (11..20)
  rankingWeek: 'atual', // 'atual' | 'anterior'
  globalOnlinePlayers: 3064,
  publicConfig: {
    platform_name: 'Naipe',
    fb_pixel_id: '',
    fb_events_enabled: { PageView: true, ViewContent: true, CompleteRegistration: true, InitiateCheckout: true, Purchase: true },
    min_deposit: 20,
    min_withdraw: 20,
    bot_win_rate_pct: 100,
    rollover_target: 10,
    deposit_bonus_pct: 200
  },
  user: null, // { id, name: 'Julio', balance: 0.00, bonus: 0.00, wageredTotal: 0, wageredSinceWithdraw: 7.5, rankingPts: 0 }
  transactions: [],
  withdrawals: [],
  matches: [],
  joinedTourneys: {},
  tableSounds: localStorage.getItem('naipe_table_sounds') !== 'false'
};
window.__naipeState = state;

// ==================== BACKEND API + DYNAMIC META PIXEL / CAPI CLIENT ====================
const PLAYER_JWT_KEY = 'naipe_player_jwt';
const PLAYER_CACHE_KEY = 'naipe_player_cache';

function getPlayerToken() {
  return localStorage.getItem(PLAYER_JWT_KEY) || '';
}

function setPlayerToken(token) {
  if (token) {
    localStorage.setItem(PLAYER_JWT_KEY, token);
  } else {
    localStorage.removeItem(PLAYER_JWT_KEY);
    localStorage.removeItem(PLAYER_CACHE_KEY);
  }
}

async function naipeApi(pathname, { method = 'GET', body = undefined } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getPlayerToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(pathname, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Erro HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

let loadedFbPixelId = '';
function initFacebookPixel(pixelId) {
  const cleanId = String(pixelId || '').trim();
  if (!cleanId || loadedFbPixelId === cleanId) return;
  loadedFbPixelId = cleanId;

  if (!window.fbq) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  }
  try {
    window.fbq('init', cleanId);
  } catch (_) {}
}

function getCookieVal(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : '';
}

function trackBrowserPixel(eventName, params = {}, eventId = '') {
  const enabledMap = state.publicConfig?.fb_events_enabled || {};
  if (enabledMap[eventName] === false) return;
  if (typeof window.fbq === 'function' && loadedFbPixelId) {
    try {
      if (eventId) {
        window.fbq('track', eventName, params, { eventID: eventId });
      } else {
        window.fbq('track', eventName, params);
      }
    } catch (_) {}
  }
}

async function openPhoneVerificationModal(returnTab = 'perfil') {
  const initialPhone = state.user?.phone || '';
  if (window.__otpResendTimer) {
    clearInterval(window.__otpResendTimer);
    window.__otpResendTimer = null;
  }

  openModal(`
    <h3 class="modal-title">Confirmar Celular</h3>
    <p class="modal-subtitle" id="otpModalSubtitle" style="margin-top:6px;">
      Confira seu WhatsApp com DDD e toque em <strong>Enviar código</strong> para receber os 6 dígitos.
    </p>

    <div class="form-group" style="margin-top:12px;">
      <label style="display:block;font-size:11px;font-weight:800;letter-spacing:0.07em;color:rgba(245,235,214,0.78);margin-bottom:4px;">CELULAR / WHATSAPP</label>
      <input
        id="otpPhoneInput"
        class="form-input"
        type="tel"
        inputmode="tel"
        value="${initialPhone}"
        placeholder="+55 (11) 99999-9999"
        style="width:100%;min-width:0;"
        autocomplete="tel"
      />
      <button
        type="button"
        id="btnSendOtpCode"
        style="width:100%;height:44px;margin-top:6px;border-radius:999px;border:1.5px solid #29B873;background:#108E4F;color:#FFFFFF;font-family:inherit;font-size:13.5px;font-weight:800;cursor:pointer;"
      >
        Enviar código
      </button>
    </div>

    <div class="form-group" style="margin-top:12px;">
      <label style="display:block;font-size:11px;font-weight:800;letter-spacing:0.07em;color:rgba(245,235,214,0.78);margin-bottom:4px;">CÓDIGO DE 6 DÍGITOS</label>
      <input
        id="smsCodeInputUnified"
        class="form-input"
        type="text"
        inputmode="numeric"
        value=""
        placeholder="000000"
        maxlength="6"
        style="width:100%;min-width:0;text-align:center;font-size:18px;letter-spacing:0.22em;font-weight:800;"
        autocomplete="one-time-code"
      />
    </div>

    <button type="button" class="btn-primary-cream" id="btnVerifyOtpUnified">Confirmar Código</button>
  `);

  const subEl = document.getElementById('otpModalSubtitle');
  const phoneInp = document.getElementById('otpPhoneInput');
  const sendBtn = document.getElementById('btnSendOtpCode');
  const inpEl = document.getElementById('smsCodeInputUnified');
  const btnEl = document.getElementById('btnVerifyOtpUnified');

  if (inpEl) inpEl.value = '';

  inpEl?.addEventListener('input', () => {
    inpEl.value = inpEl.value.replace(/\D/g, '').slice(0, 6);
  });

  sendBtn?.addEventListener('click', async () => {
    if (!getPlayerToken()) {
      showNaipeToast('Faça login para confirmar seu celular.');
      return;
    }
    const typedPhone = (phoneInp?.value || '').trim();
    if (typedPhone.replace(/\D/g, '').length < 10) {
      showNaipeToast('Informe seu celular com DDD antes de enviar.');
      phoneInp?.focus();
      return;
    }

    sendBtn.disabled = true;
    sendBtn.textContent = 'Enviando...';
    if (inpEl) inpEl.value = '';

    try {
      const sendRes = await naipeApi('/api/phone/send-code', {
        method: 'POST',
        body: { phone: typedPhone }
      });
      const confirmedPhone = sendRes?.phone || typedPhone;
      if (state.user) state.user.phone = confirmedPhone;
      if (subEl) {
        subEl.innerHTML = `<span style="color:#78F0B4;">Código enviado para o WhatsApp <strong>${confirmedPhone}</strong>! Digite os 6 dígitos abaixo:</span>`;
      }
      showNaipeToast('Código de verificação enviado para seu WhatsApp!');
      inpEl?.focus();

      let rem = 45;
      if (window.__otpResendTimer) clearInterval(window.__otpResendTimer);
      sendBtn.textContent = `Reenviar (${rem}s)`;
      window.__otpResendTimer = setInterval(() => {
        rem -= 1;
        const liveBtn = document.getElementById('btnSendOtpCode');
        if (!liveBtn) {
          clearInterval(window.__otpResendTimer);
          window.__otpResendTimer = null;
          return;
        }
        if (rem <= 0) {
          clearInterval(window.__otpResendTimer);
          window.__otpResendTimer = null;
          liveBtn.disabled = false;
          liveBtn.textContent = 'Reenviar código';
        } else {
          liveBtn.textContent = `Reenviar (${rem}s)`;
        }
      }, 1000);
    } catch (err) {
      sendBtn.disabled = false;
      sendBtn.textContent = 'Enviar código';
      const errMsg = err?.message || 'Não foi possível enviar o código.';
      if (subEl) {
        subEl.innerHTML = `<span style="color:#F3A89E;">${errMsg}</span>`;
      }
      showNaipeToast(errMsg);
    }
  });

  btnEl?.addEventListener('click', async () => {
    const typedCode = (inpEl?.value || '').replace(/\D/g, '');
    if (typedCode.length !== 6) {
      showNaipeToast('Digite os 6 dígitos do código enviado.');
      inpEl?.focus();
      return;
    }
    if (!getPlayerToken()) {
      showNaipeToast('Sessão expirada. Faça login novamente.');
      return;
    }
    try {
      btnEl.disabled = true;
      const verRes = await naipeApi('/api/phone/verify-code', {
        method: 'POST',
        body: { code: typedCode }
      });
      if (verRes?.user) applyServerUserPayload({ user: verRes.user });
      if (state.user) state.user.phoneConfirmed = true;
      if (window.__otpResendTimer) {
        clearInterval(window.__otpResendTimer);
        window.__otpResendTimer = null;
      }
      closeModal();
      renderSecondaryTab(returnTab);
      showNaipeToast('Celular confirmado com sucesso!');
    } catch (err) {
      btnEl.disabled = false;
      showNaipeToast(err.message || 'Código inválido.');
    }
  });
}

function formatIsoShortTime(isoStr) {
  if (!isoStr) return 'Hoje';
  const dt = new Date(isoStr);
  if (Number.isNaN(dt.getTime())) return 'Hoje';
  const now = new Date();
  const hh = String(dt.getHours()).padStart(2, '0');
  const mm = String(dt.getMinutes()).padStart(2, '0');
  if (dt.toDateString() === now.toDateString()) return `Hoje, ${hh}:${mm}`;
  const dd = String(dt.getDate()).padStart(2, '0');
  const mo = String(dt.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mo}, ${hh}:${mm}`;
}

function applyServerUserPayload(payload) {
  if (!payload || !payload.user) return;
  const u = payload.user;
  const prevPhoneConfirmed = state.user?.phoneConfirmed || false;
  state.user = {
    id: u.id,
    name: u.name || 'Julio',
    nickname: u.nickname || '',
    email: u.email || '',
    phone: u.phone || '+55 (47) 99147-7590',
    cpfMasked: u.cpf_masked || u.cpfMasked || '***.209.144-**',
    balance: Number(u.balance || 0),
    bonus: Number(u.bonus_balance ?? u.bonus ?? 0),
    wageredTotal: Number(u.wagered_total ?? u.wageredTotal ?? 0),
    wageredSinceWithdraw: Number(u.wagered_since_withdraw ?? u.wageredSinceWithdraw ?? 0),
    xp: Number(u.xp || 0),
    rankingPts: Number(u.ranking_pts ?? u.rankingPts ?? 0),
    referralCode: u.referral_code || '',
    phoneConfirmed: Boolean(u.phone_confirmed || prevPhoneConfirmed)
  };
  try {
    localStorage.setItem(PLAYER_CACHE_KEY, JSON.stringify(state.user));
  } catch (_) {}

  if (Array.isArray(payload.matches)) {
    const iconByGame = {
      'truco-paulista': '#icon-truco-paulista',
      'truco-mineiro': '#icon-truco-mineiro',
      cacheta: '#icon-cacheta',
      domino: '#icon-domino'
    };
    state.matches = payload.matches.map((m) => ({
      dbId: m.id,
      id: m.match_code || `#NP-${String(m.id || '').slice(0, 4).toUpperCase()}`,
      gameId: m.game_id || 'truco-paulista',
      gameTitle: m.game_title || 'Truco Paulista',
      gameIcon: iconByGame[m.game_id] || '#icon-truco-paulista',
      modeShort: m.mode || 'SOLO',
      opponent: m.opponent_name || 'Rival',
      entry: Number(m.entry_amount || 0),
      netPrize: Number(m.net_prize || 0),
      score: m.final_score || (m.result === 'in_progress' ? 'Em andamento' : ''),
      status: m.result === 'win' ? 'vitoria' : (m.result === 'loss' ? 'derrota' : 'em_andamento'),
      seedHash: m.seed_hash || '',
      startedAt: formatIsoShortTime(m.started_at)
    }));
  }

  if (Array.isArray(payload.withdrawals)) {
    state.withdrawals = payload.withdrawals.map((w) => ({
      id: w.id,
      amount: Number(w.amount || 0),
      keyLabel: w.pix_key || 'CPF',
      dateStr: formatIsoShortTime(w.created_at),
      status: w.status === 'paid' ? 'Pago via PIX' : (w.status === 'rejected' ? 'Estornado' : 'Aguardando PIX')
    }));
  }

  if (Array.isArray(payload.transactions)) {
    state.transactions = payload.transactions.map((tx) => ({
      label: tx.description || tx.type || 'Movimentação',
      amount: Number(tx.amount || 0)
    }));
  }
}

const VISITOR_ID_KEY = 'naipe_visitor_id';
const SESSION_ID_KEY = 'naipe_visit_session_id';
const PV_COUNTED_KEY = 'naipe_pv_session_counted';

function getOrCreateVisitorIds() {
  let vid = '';
  let sid = '';
  try {
    vid = localStorage.getItem(VISITOR_ID_KEY) || '';
    if (!vid) {
      vid = `vis_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(VISITOR_ID_KEY, vid);
    }
  } catch {
    vid = `vis_mem_${Math.random().toString(36).slice(2, 10)}`;
  }
  try {
    sid = sessionStorage.getItem(SESSION_ID_KEY) || '';
    if (!sid) {
      sid = `ses_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem(SESSION_ID_KEY, sid);
    }
  } catch {
    sid = vid;
  }
  return { visitorId: vid, sessionId: sid };
}

function sendLivePresencePing() {
  const { visitorId, sessionId } = getOrCreateVisitorIds();
  naipeApi('/api/presence/ping', {
    method: 'POST',
    body: {
      visitorId,
      sessionId,
      path: state.activeTab ? `/${state.activeTab}` : '/'
    }
  }).catch(() => {});
}

function initLivePresenceLifecycle() {
  if (window.__naipePresenceStarted) return;
  window.__naipePresenceStarted = true;

  sendLivePresencePing();
  setInterval(() => {
    if (document.visibilityState !== 'hidden') {
      sendLivePresencePing();
    }
  }, 10000);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      sendLivePresencePing();
    }
  });

  const notifyLeave = () => {
    try {
      const { visitorId, sessionId } = getOrCreateVisitorIds();
      const payload = JSON.stringify({ visitorId, sessionId });
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon('/api/presence/leave', blob);
      } else {
        fetch('/api/presence/leave', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true
        }).catch(() => {});
      }
    } catch (_) {}
  };

  window.addEventListener('pagehide', notifyLeave);
  window.addEventListener('beforeunload', notifyLeave);
}

async function bootBackendSync() {
  initLivePresenceLifecycle();

  try {
    const cfg = await naipeApi('/api/public-config');
    if (cfg && typeof cfg === 'object') {
      state.publicConfig = { ...state.publicConfig, ...cfg };
      if (cfg.fb_pixel_id) {
        initFacebookPixel(cfg.fb_pixel_id);
      }
      // Dispara PageView do Pixel / log apenas 1 vez por sessão real (evita inflar aleatoriamente em F5)
      let alreadyCounted = false;
      try {
        alreadyCounted = sessionStorage.getItem(PV_COUNTED_KEY) === '1';
        if (!alreadyCounted) sessionStorage.setItem(PV_COUNTED_KEY, '1');
      } catch (_) {}

      if (!alreadyCounted) {
        const { sessionId } = getOrCreateVisitorIds();
        const pvId = `pv_${sessionId}`;
        trackBrowserPixel('PageView', {}, pvId);
        naipeApi('/api/track', {
          method: 'POST',
          body: {
            eventName: 'PageView',
            eventId: pvId,
            sourceUrl: window.location.href,
            fbp: getCookieVal('_fbp'),
            fbc: getCookieVal('_fbc')
          }
        }).catch(() => {});
      }
    }
  } catch (_) {}

  if (getPlayerToken()) {
    try {
      const me = await naipeApi('/api/me');
      if (!me || !me.user || !me.user.id) {
        state.user = null;
        setPlayerToken('');
        syncAuthHeader();
      } else {
        applyServerUserPayload(me);
        syncAuthHeader();
        renderGames();
        if (state.activeTab !== 'jogar') {
          renderSecondaryTab(state.activeTab);
        }
      }
    } catch (_) {
      state.user = null;
      setPlayerToken('');
      syncAuthHeader();
    }
  } else {
    state.user = null;
    syncAuthHeader();
  }
}

// Anchor baseline counts on every ticket so live joins/leaves stay organic without drifting permanently
GAMES_DATA.forEach((g) => {
  g.tickets.forEach((t) => {
    t.baseSolo = t.soloPlayers;
    if (typeof t.arenaPlayers === 'number') {
      t.baseArena = t.arenaPlayers;
    }
  });
});

const RANKING_PLAYERS_LIVE = [
  { uid: 'p1', nameHtml: 'Jogador<br>anônimo', namePlain: 'Jogador anônimo', suit: 'blue', pts: 60195072 },
  { uid: 'p2', nameHtml: 'bruno1514', namePlain: 'bruno1514', suit: 'red', pts: 50845460 },
  { uid: 'p3', nameHtml: 'Jogador<br>anônimo', namePlain: 'Jogador anônimo', suit: 'blue', pts: 42637050 },
  { uid: 'p4', nameHtml: 'ibinhoo', namePlain: 'ibinhoo', suit: 'red', pts: 23179530 },
  { uid: 'p5', nameHtml: 'Jogador<br>anônimo', namePlain: 'Jogador anônimo', suit: 'blue', pts: 21945000 },
  { uid: 'p6', nameHtml: 'Jogador<br>anônimo', namePlain: 'Jogador anônimo', suit: 'red', pts: 18576410 },
  { uid: 'p7', nameHtml: 'luiszarbim', namePlain: 'luiszarbim', suit: 'blue', pts: 17044400 },
  { uid: 'p8', nameHtml: 'breguinha', namePlain: 'breguinha', suit: 'red', pts: 15712940 },
  { uid: 'p9', nameHtml: 'Jogador<br>anônimo', namePlain: 'Jogador anônimo', suit: 'blue', pts: 15235850 },
  { uid: 'p10', nameHtml: 'Top1', namePlain: 'Top1', suit: 'red', pts: 15172600 },
  { uid: 'p11', nameHtml: 'ReiDoZap_SP', namePlain: 'ReiDoZap_SP', suit: 'blue', pts: 14820100 },
  { uid: 'p12', nameHtml: 'Mineiro7Copas', namePlain: 'Mineiro7Copas', suit: 'red', pts: 14190450 },
  { uid: 'p13', nameHtml: 'Jogador<br>anônimo', namePlain: 'Jogador anônimo', suit: 'blue', pts: 13650800 },
  { uid: 'p14', nameHtml: 'CachetaVip', namePlain: 'CachetaVip', suit: 'red', pts: 12980200 },
  { uid: 'p15', nameHtml: 'BuchaDeSena', namePlain: 'BuchaDeSena', suit: 'blue', pts: 12410000 },
  { uid: 'p16', nameHtml: 'TrucoNeles', namePlain: 'TrucoNeles', suit: 'red', pts: 11895300 },
  { uid: 'p17', nameHtml: 'Jogador<br>anônimo', namePlain: 'Jogador anônimo', suit: 'blue', pts: 11320750 },
  { uid: 'p18', nameHtml: 'PaulistaZap', namePlain: 'PaulistaZap', suit: 'red', pts: 10940120 },
  { uid: 'p19', nameHtml: 'GaloCego_MG', namePlain: 'GaloCego_MG', suit: 'blue', pts: 10412900 },
  { uid: 'p20', nameHtml: 'CoringaReal', namePlain: 'CoringaReal', suit: 'red', pts: 9985400 }
];

const RANKING_PREV_WEEK = [
  { uid: 'pw1', nameHtml: 'bruno1514', namePlain: 'bruno1514', suit: 'red', pts: 64812900 },
  { uid: 'pw2', nameHtml: 'Jogador<br>anônimo', namePlain: 'Jogador anônimo', suit: 'blue', pts: 58320110 },
  { uid: 'pw3', nameHtml: 'ibinhoo', namePlain: 'ibinhoo', suit: 'red', pts: 47910400 },
  { uid: 'pw4', nameHtml: 'luiszarbim', namePlain: 'luiszarbim', suit: 'blue', pts: 31450200 },
  { uid: 'pw5', nameHtml: 'Top1', namePlain: 'Top1', suit: 'red', pts: 28120800 },
  { uid: 'pw6', nameHtml: 'breguinha', namePlain: 'breguinha', suit: 'red', pts: 24980000 },
  { uid: 'pw7', nameHtml: 'Jogador<br>anônimo', namePlain: 'Jogador anônimo', suit: 'blue', pts: 21305600 },
  { uid: 'pw8', nameHtml: 'ReiDoZap_SP', namePlain: 'ReiDoZap_SP', suit: 'blue', pts: 19440100 },
  { uid: 'pw9', nameHtml: 'Mineiro7Copas', namePlain: 'Mineiro7Copas', suit: 'red', pts: 17890300 },
  { uid: 'pw10', nameHtml: 'CachetaVip', namePlain: 'CachetaVip', suit: 'red', pts: 16210500 }
];

function formatPts(n) {
  return Math.round(n).toLocaleString('pt-BR');
}

// Computes exact countdown digits [D1,D2, H1,H2, M1,M2, S1,S2] until next Monday 00:00:00 (Seg · 00:00)
function getMondayCountdownDigits(now = new Date()) {
  const day = now.getDay(); // 0 = Sun, 1 = Mon, ..., 5 = Fri, 6 = Sat
  const daysUntilMon = day === 0 ? 1 : (8 - day);
  const nextMonday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysUntilMon, 0, 0, 0, 0);
  const totalSec = Math.max(0, Math.floor((nextMonday - now) / 1000));

  const dd = String(Math.floor(totalSec / 86400)).padStart(2, '0');
  const hh = String(Math.floor((totalSec % 86400) / 3600)).padStart(2, '0');
  const mm = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const ss = String(totalSec % 60).padStart(2, '0');
  return [dd[0], dd[1], hh[0], hh[1], mm[0], mm[1], ss[0], ss[1]];
}

let rankingClockInterval = null;
let rankingLiveSwapInterval = null;
let lastRankingDigits = null;

const PT_MONTHS_SHORT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function formatShortDayMonth(dateObj) {
  const dd = String(dateObj.getDate()).padStart(2, '0');
  const mmm = PT_MONTHS_SHORT[dateObj.getMonth()];
  return `${dd} ${mmm}`;
}

// Dynamic Wide Horizontal Tournament Ticket SVG Builder (viewBox 0 0 425 304)
const WIDE_TOURNEY_SVG_CACHE = {};

function buildWideTourneyPath() {
  const W = 425;
  const H = 304;
  const stubX = 291; // 68.5% vertical perforation line
  const stubNotchR = 10.5;
  const r = 4.6;
  const dNotch = r * 2;

  // Top edge: left segment (0 -> stubX - stubNotchR) + big notch + right segment (stubX + stubNotchR -> W)
  let d = `M 0 0`;

  function appendScallopsLR(startX, endX, yEdge) {
    const span = endX - startX;
    const count = Math.max(3, Math.floor(span / 12.2));
    const tip = (span - count * dNotch) / (count + 1);
    let cx = startX;
    for (let i = 0; i < count; i++) {
      cx += tip;
      d += ` L ${cx.toFixed(2)} ${yEdge}`;
      const nx = cx + dNotch;
      d += ` A ${r} ${r} 0 0 0 ${nx.toFixed(2)} ${yEdge}`;
      cx = nx;
    }
    d += ` L ${endX.toFixed(2)} ${yEdge}`;
  }

  function appendScallopsRL(startX, endX, yEdge) {
    const span = startX - endX;
    const count = Math.max(3, Math.floor(span / 12.2));
    const tip = (span - count * dNotch) / (count + 1);
    let cx = startX;
    for (let i = 0; i < count; i++) {
      cx -= tip;
      d += ` L ${cx.toFixed(2)} ${yEdge}`;
      const nx = cx - dNotch;
      d += ` A ${r} ${r} 0 0 0 ${nx.toFixed(2)} ${yEdge}`;
      cx = nx;
    }
    d += ` L ${endX.toFixed(2)} ${yEdge}`;
  }

  appendScallopsLR(0, stubX - stubNotchR, 0);
  d += ` A ${stubNotchR} ${stubNotchR} 0 0 0 ${(stubX + stubNotchR).toFixed(2)} 0`;
  appendScallopsLR(stubX + stubNotchR, W, 0);

  // Right straight edge
  d += ` L ${W} ${H}`;

  // Bottom edge (right -> left) with big notch at stubX
  appendScallopsRL(W, stubX + stubNotchR, H);
  d += ` A ${stubNotchR} ${stubNotchR} 0 0 0 ${(stubX - stubNotchR).toFixed(2)} ${H}`;
  appendScallopsRL(stubX - stubNotchR, 0, H);

  // Left straight edge
  d += ` L 0 0 Z`;
  return d;
}

const WIDE_TOURNEY_PATH = buildWideTourneyPath();

function getWideTourneySvg(themeKey) {
  if (WIDE_TOURNEY_SVG_CACHE[themeKey]) return WIDE_TOURNEY_SVG_CACHE[themeKey];
  const t = TICKET_THEMES[themeKey];
  const clipId = `wide-tourney-clip-${themeKey}`;
  const gradId = `wide-tourney-grad-${themeKey}`;
  const perfStroke = themeKey === 'green' ? 'rgba(246,234,209,0.42)' : 'rgba(8,27,75,0.28)';

  let circles = '';
  const rowStep = 5.2;
  const colStep = 6.0;
  let rowIdx = 0;
  for (let y = 3.5; y <= 104; y += rowStep) {
    const progress = (y - 3.5) / 100.5;
    const rad = 2.55 * Math.pow(1 - progress, 1.15) + 0.3;
    const offset = (rowIdx % 2 === 1) ? colStep / 2 : 0;
    for (let x = -2 + offset; x <= 428; x += colStep) {
      circles += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(2)}" fill="${t.dotColor}" fill-opacity="${t.dotOpacity}" />`;
    }
    rowIdx++;
  }

  const svg = `
    <svg class="tourney-bg-svg" viewBox="0 0 425 304" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="${clipId}">
          <path d="${WIDE_TOURNEY_PATH}" />
        </clipPath>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="304" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${t.baseTop}" />
          <stop offset="45%" stop-color="${t.baseBottom}" />
          <stop offset="100%" stop-color="${t.baseBottom}" />
        </linearGradient>
      </defs>
      <g clip-path="url(#${clipId})">
        <rect x="0" y="0" width="425" height="304" fill="url(#${gradId})" />
        ${circles}
        <line x1="291" y1="14" x2="291" y2="290" stroke="${perfStroke}" stroke-width="1.6" stroke-dasharray="4.2 4.2" />
      </g>
    </svg>
  `;
  WIDE_TOURNEY_SVG_CACHE[themeKey] = svg;
  return svg;
}

// Dynamic Tournament Schedule Calculator based on real system Date/Time
function getDynamicTournaments(now = new Date()) {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  function resolveNextOccurrence(hour, minute, closeMinutesBefore = 3) {
    let startDt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0, 0);
    let closeDt = new Date(startDt.getTime() - closeMinutesBefore * 60 * 1000);
    if (now >= closeDt) {
      // Roll automatically to tomorrow so the day label changes dynamically!
      startDt = new Date(startDt.getTime() + 24 * 60 * 60 * 1000);
      closeDt = new Date(startDt.getTime() - closeMinutesBefore * 60 * 1000);
    }

    const targetDay = new Date(startDt.getFullYear(), startDt.getMonth(), startDt.getDate());
    const diffDays = Math.round((targetDay - startOfToday) / (24 * 60 * 60 * 1000));
    const dayBadge = diffDays === 0
      ? 'HOJE'
      : (diffDays === 1 ? 'AMANHÃ' : formatShortDayMonth(startDt).toUpperCase());

    const hh = String(startDt.getHours()).padStart(2, '0');
    const mm = String(startDt.getMinutes()).padStart(2, '0');
    const chh = String(closeDt.getHours()).padStart(2, '0');
    const cmm = String(closeDt.getMinutes()).padStart(2, '0');

    const diffSec = Math.max(0, Math.floor((closeDt - now) / 1000));
    let closeText = '';
    if (diffSec <= 3600) {
      const mins = Math.floor(diffSec / 60);
      const secs = diffSec % 60;
      closeText = `fecha em ${mins}min ${String(secs).padStart(2, '0')}s`;
    } else {
      closeText = `fecha às ${chh}:${cmm}`;
    }

    return {
      dayBadge,
      timeStr: `${hh}:${mm}`,
      closeText,
      isUrgentCountdown: diffSec <= 3600
    };
  }

  // Next upcoming hourly edition for Troféu do Veludo Verde so countdown ticks live 24/7 (and rolls HOJE -> AMANHÃ near midnight!)
  let nextHourDt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours() + 1, 0, 0, 0);
  if (now >= new Date(nextHourDt.getTime() - 3 * 60 * 1000)) {
    nextHourDt = new Date(nextHourDt.getTime() + 60 * 60 * 1000);
  }
  const nextCloseDt = new Date(nextHourDt.getTime() - 3 * 60 * 1000);
  const nextTargetDay = new Date(nextHourDt.getFullYear(), nextHourDt.getMonth(), nextHourDt.getDate());
  const nextDiffDays = Math.round((nextTargetDay - startOfToday) / 86400000);
  const nextDiffSec = Math.max(0, Math.floor((nextCloseDt - now) / 1000));
  const slot1 = {
    dayBadge: nextDiffDays === 0 ? 'HOJE' : (nextDiffDays === 1 ? 'AMANHÃ' : formatShortDayMonth(nextHourDt).toUpperCase()),
    timeStr: `${String(nextHourDt.getHours()).padStart(2, '0')}:${String(nextHourDt.getMinutes()).padStart(2, '0')}`,
    closeText: `fecha em ${Math.floor(nextDiffSec / 60)}min ${String(nextDiffSec % 60).padStart(2, '0')}s`,
    isUrgentCountdown: true
  };
  const slot2 = resolveNextOccurrence(23, 59, 3);

  return [
    {
      id: 'veludo-verde',
      titleHtml: 'Troféu do<br>Veludo Verde',
      titlePlain: 'Troféu do Veludo Verde',
      theme: 'green',
      format: 'Dupla',
      baseRegistered: 12,
      maxPlayers: 256,
      prizeFormatted: '5.000,00',
      entryMain: '90',
      entryCents: ',00',
      entryAmount: 90,
      feeFormatted: '10,00',
      feeAmount: 10,
      inlineRegRow: false,
      ...slot1
    },
    {
      id: 'serenata-copacabana',
      titleHtml: 'Serenata de<br>Copacabana',
      titlePlain: 'Serenata de Copacabana',
      theme: 'beige',
      format: 'Dupla',
      baseRegistered: 18,
      maxPlayers: 2048,
      prizeFormatted: '350,00',
      entryMain: '9',
      entryCents: ',00',
      entryAmount: 9,
      feeFormatted: '1,00',
      feeAmount: 1,
      inlineRegRow: true,
      ...slot2
    }
  ];
}

let torneiosTickInterval = null;

function generateSeedHash() {
  const chars = '0123456789abcdef';
  let out = '';
  for (let i = 0; i < 64; i++) {
    out += chars[Math.floor(Math.random() * 16)];
  }
  return out;
}

function formatBRL(num) {
  return num.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getSizeClass(val) {
  if (val.endsWith('K')) return 'size-k';
  if (val.length === 1) return 'size-1d';
  if (val.length === 2) return 'size-2d';
  return 'size-3d';
}

// ==================== RENDERING ====================
const sectionsContainer = document.getElementById('gameSectionsContainer');
const viewJogar = document.getElementById('viewJogar');
const viewSecondary = document.getElementById('viewSecondary');
const topStickyZone = document.getElementById('topStickyZone');

function updateStickyOffset() {
  if (!topStickyZone) return;
  const h = topStickyZone.getBoundingClientRect().height;
  document.documentElement.style.setProperty('--top-sticky-height', `${Math.floor(h - 1)}px`);
}

function renderGames() {
  const gamesToShow = state.activeFilter === 'all'
    ? GAMES_DATA
    : GAMES_DATA.filter((g) => g.id === state.activeFilter);

  sectionsContainer.innerHTML = gamesToShow.map((game) => {
    const modeToggleHtml = game.hasModes
      ? `
        <div class="mode-toggle-group" role="group" aria-label="Modo de ${game.title}">
          <button type="button" class="mode-btn mode-btn-solo ${game.activeMode === 'solo' ? 'active' : ''}" data-game-mode="${game.id}" data-mode="solo">
            SOLO
          </button>
          <button type="button" class="mode-btn mode-btn-arena ${game.activeMode === 'arena' ? 'active' : ''}" data-game-mode="${game.id}" data-mode="arena">
            <svg class="arena-sword-icon"><use href="#icon-swords"></use></svg>
            <span>ARENA</span>
          </button>
        </div>
      `
      : '';

    const ticketsHtml = game.tickets.map((ticket, idx) => {
      const playersCount = game.activeMode === 'arena' && typeof ticket.arenaPlayers === 'number'
        ? ticket.arenaPlayers
        : ticket.soloPlayers;

      const sizeClass = getSizeClass(ticket.value);
      const centsHtml = ticket.cents ? `<span class="ticket-cents">${ticket.cents}</span>` : '';

      return `
        <button
          type="button"
          class="ticket-card theme-${ticket.theme}"
          data-game-id="${game.id}"
          data-ticket-idx="${idx}"
          aria-label="${game.title} Entrada R$ ${ticket.value}${ticket.cents}, Taxa R$ ${ticket.fee}, ${playersCount} jogadores"
        >
          ${getTicketSvgMarkup(ticket.theme)}
          <div class="ticket-content">
            <div class="ticket-top-zone">
              <div class="ticket-price-row">
                <span class="ticket-currency">R$</span>
                <span class="ticket-value-main ${sizeClass}">${ticket.value}</span>
                ${centsHtml}
              </div>
              <span class="ticket-entrada-label">ENTRADA</span>
            </div>

            <div class="ticket-taxa-row">
              <span class="ticket-perf-dash"></span>
              <span class="ticket-taxa-text">Taxa <strong>R$ ${ticket.fee}</strong></span>
              <span class="ticket-perf-dash"></span>
            </div>

            <div class="ticket-players-zone">
              <div class="ticket-players-pill">
                <svg class="ticket-user-icon"><use href="#icon-user-solid"></use></svg>
                <span class="ticket-players-count">${playersCount}</span>
              </div>
            </div>
          </div>
        </button>
      `;
    }).join('');

    return `
      <section class="game-section" id="section-${game.id}">
        <div class="section-header">
          <div class="section-title-group">
            <svg class="section-game-icon"><use href="${game.icon}"></use></svg>
            <h2 class="section-title">${game.title}</h2>
          </div>
          ${modeToggleHtml}
        </div>
        <div class="tickets-grid">
          ${ticketsHtml}
        </div>
      </section>
    `;
  }).join('');

  updateStickyOffset();
}

function renderSecondaryTab(tab) {
  if (tab === 'arena') {
    switchTab('arena');
    return;
  }

  if (tab === 'ranking') {
    viewSecondary.classList.add('perfil-tab-active');
    const userName = state.user ? (state.user.name || 'Julio') : '';
    const userInitial = userName ? (userName.trim().charAt(0).toUpperCase() || 'J') : 'J';
    const footerHtml = document.getElementById('siteFooter')?.outerHTML || '';

    const subbarHtml = state.user
      ? `
        <div class="logged-in-subbar perfil-subbar-scroll">
          <div class="online-players-capsule">
            <div class="online-group-avatar">
              <svg class="online-group-svg" viewBox="0 0 24 24" fill="none">
                <circle cx="9.2" cy="8.5" r="2.7" fill="currentColor" />
                <path d="M4.2 16.5C4.2 14.2 6.3 12.7 9.2 12.7C12.1 12.7 14.2 14.2 14.2 16.5C14.2 17 13.8 17.3 13.3 17.3H5.1C4.6 17.3 4.2 17 4.2 16.5Z" fill="currentColor" />
                <circle cx="15.8" cy="9.4" r="2.1" fill="currentColor" opacity="0.82" />
                <path d="M14.5 13.3C16.9 13.4 18.8 14.6 18.8 16.6C18.8 17 18.5 17.3 18 17.3H15.4" fill="currentColor" opacity="0.82" />
              </svg>
              <span class="online-live-dot"></span>
            </div>
            <div class="online-players-label">
              <strong>2.994</strong> <span>jogadores online</span>
            </div>
          </div>

          <div class="friends-party-capsule">
            <button type="button" class="party-initial-btn" id="rankingGoPerfilBtn" title="Seu perfil">${userInitial}</button>
            <button type="button" class="party-plus-btn" id="rankingPartyInviteBtn" aria-label="Convidar amigo">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
                <line x1="8" y1="3" x2="8" y2="13" />
                <line x1="3" y1="8" x2="13" y2="8" />
              </svg>
            </button>
          </div>
        </div>
      `
      : '';

    const isPrevWeek = state.rankingWeek === 'anterior';
    const activeDataset = isPrevWeek ? RANKING_PREV_WEEK : RANKING_PLAYERS_LIVE;
    const leader = activeDataset[0];
    const thirdPlacePts = activeDataset[2]?.pts || 42637050;
    const userPts = state.user?.rankingPts || 0;
    const missingPts = Math.max(0, thirdPlacePts - userPts);
    const pctToPrize = Math.min(100, (userPts / thirdPlacePts) * 100);

    const digits = getMondayCountdownDigits(new Date());
    lastRankingDigits = digits.slice();

    const now = new Date();
    const updatedStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    function getAvatarForRank(rankNumber, suit) {
      if (rankNumber === 1) return { src: '/rank-av-1.png', cls: '' };
      if (rankNumber === 2) return { src: '/rank-av-2.png', cls: '' };
      if (rankNumber === 3) return { src: '/rank-av-3.png', cls: '' };
      return { src: suit === 'red' ? '/rank-av-red.png' : '/rank-av-blue.png', cls: 'card-std' };
    }

    function buildLeaderboardRowsHtml() {
      const pageStart = (state.rankingPage - 1) * 10;
      const slice = activeDataset.slice(pageStart, pageStart + 10);
      return slice.map((p, idx) => {
        const rankNum = pageStart + idx + 1;
        const posStr = String(rankNum).padStart(2, '0');
        const av = getAvatarForRank(rankNum, p.suit);
        const isPrizePos = rankNum <= 3;
        const crownSvg = rankNum === 1
          ? `<svg width="16" height="13" viewBox="0 0 18 14" fill="none"><path d="M1.5 12.5L3 4L7 8L9 2L11 8L15 4L16.5 12.5H1.5Z" fill="#EFE1C6"/></svg>`
          : '';

        return `
          <div class="ranking-player-row ${rankNum === 1 ? 'rank-1' : ''}" data-player-uid="${p.uid}">
            <span class="ranking-pos-num">${posStr}</span>
            <img src="${av.src}" alt="Posição ${posStr}" class="ranking-avatar-img ${av.cls}" />
            <div class="ranking-player-info">
              <div class="ranking-player-name-line">
                <span class="ranking-player-name">${p.nameHtml}</span>
                ${crownSvg}
              </div>
              ${isPrizePos ? `<span class="ranking-prize-tag">POSIÇÃO PREMIADA</span>` : ''}
            </div>
            <span class="ranking-player-pts">${formatPts(p.pts)} pts</span>
          </div>
        `;
      }).join('');
    }

    const totalPages = isPrevWeek ? 1 : 2;
    const rangeStart = (state.rankingPage - 1) * 10 + 1;
    const rangeEnd = Math.min(activeDataset.length, state.rankingPage * 10);

    viewSecondary.innerHTML = `
      <div class="ranking-page-wrap">
        ${subbarHtml}

        <!-- Card 1: Split-Flap Countdown Clock + Your Points -->
        <div class="ranking-timer-card">
          <div class="ranking-timer-top">
            <div class="ranking-timer-head">
              <strong class="ranking-timer-title">${isPrevWeek ? 'Semana encerrada' : 'Encerra em'}</strong>
              <span class="ranking-timer-end">Seg · 00:00</span>
            </div>

            <div class="ranking-clock-row" id="rankingFlipClock">
              <div class="ranking-clock-unit">
                <div class="ranking-digit-pair">
                  <div class="ranking-digit-slot" data-dslot="0"><span class="ranking-digit-val">${isPrevWeek ? '0' : digits[0]}</span></div>
                  <div class="ranking-digit-slot" data-dslot="1"><span class="ranking-digit-val">${isPrevWeek ? '0' : digits[1]}</span></div>
                </div>
                <span class="ranking-unit-lbl">DIAS</span>
              </div>

              <span class="ranking-clock-colon">:</span>

              <div class="ranking-clock-unit">
                <div class="ranking-digit-pair">
                  <div class="ranking-digit-slot" data-dslot="2"><span class="ranking-digit-val">${isPrevWeek ? '0' : digits[2]}</span></div>
                  <div class="ranking-digit-slot" data-dslot="3"><span class="ranking-digit-val">${isPrevWeek ? '0' : digits[3]}</span></div>
                </div>
                <span class="ranking-unit-lbl">HORAS</span>
              </div>

              <span class="ranking-clock-colon">:</span>

              <div class="ranking-clock-unit">
                <div class="ranking-digit-pair">
                  <div class="ranking-digit-slot" data-dslot="4"><span class="ranking-digit-val">${isPrevWeek ? '0' : digits[4]}</span></div>
                  <div class="ranking-digit-slot" data-dslot="5"><span class="ranking-digit-val">${isPrevWeek ? '0' : digits[5]}</span></div>
                </div>
                <span class="ranking-unit-lbl">MIN</span>
              </div>

              <span class="ranking-clock-colon">:</span>

              <div class="ranking-clock-unit">
                <div class="ranking-digit-pair">
                  <div class="ranking-digit-slot" data-dslot="6"><span class="ranking-digit-val">${isPrevWeek ? '0' : digits[6]}</span></div>
                  <div class="ranking-digit-slot" data-dslot="7"><span class="ranking-digit-val">${isPrevWeek ? '0' : digits[7]}</span></div>
                </div>
                <span class="ranking-unit-lbl">SEG</span>
              </div>
            </div>
          </div>

          <div class="ranking-timer-bottom">
            <span class="ranking-you-eyebrow">VOCÊ &nbsp;·&nbsp; ${formatPts(userPts)} PTS</span>
            <p class="ranking-you-msg" id="rankingMissingPtsMsg">
              ${missingPts > 0
                ? `Faltam ${formatPts(missingPts)} pts para igualar a última vaga premiada`
                : 'Você alcançou a zona de premiação do Ranking!'}
            </p>
            <div class="ranking-you-bar">
              <div class="ranking-you-bar-fill" style="width:${pctToPrize.toFixed(1)}%;"></div>
            </div>

            <button type="button" class="ranking-play-cta" id="btnRankingPlayUp">
              <span class="ranking-cta-chip-box">
                <svg width="24" height="24" viewBox="0 0 88 88" fill="none">
                  <circle cx="44" cy="44" r="38" fill="#F3E4C6" />
                  <circle cx="44" cy="44" r="31" stroke="#108E4F" stroke-width="8" stroke-dasharray="6 4 6 20" />
                  <circle cx="44" cy="44" r="22" fill="#F3E4C6" stroke="#108E4F" stroke-width="2.5" />
                  <path d="M35 39L40 34L48 49L54 34" stroke="#108E4F" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <span>Jogar pra subir</span>
              <svg width="17" height="17" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Card 2: NO TRONO AGORA + Prêmios Estimados -->
        <div class="ranking-throne-card">
          <div class="ranking-throne-top">
            <img src="/rank-throne.png" alt="No trono agora" class="ranking-throne-portrait" />
            <div>
              <span class="ranking-throne-eyebrow">${isPrevWeek ? 'CAMPEÃO DA SEMANA' : 'NO TRONO AGORA'}</span>
              <h2 class="ranking-throne-name" id="rankingThroneName">${leader.nameHtml}</h2>
              <span class="ranking-throne-pts" id="rankingThronePts">${formatPts(leader.pts)} PTS</span>
            </div>
          </div>

          <p class="ranking-prizes-label">Prêmios estimados em saldo real</p>

          <div class="ranking-prizes-grid">
            <!-- 1st Place Trophy Card -->
            <div class="ranking-prize-box first">
              <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                <circle cx="7" cy="9" r="1.4" fill="#22A968" />
                <path d="M29 19V23M27 21H31" stroke="#22A968" stroke-width="1.5" stroke-linecap="round" />
                <path d="M11 6H25V14.5C25 18.37 21.87 21.5 18 21.5C14.13 21.5 11 18.37 11 14.5V6Z" fill="#ECA937" stroke="#18233E" stroke-width="1.6" />
                <path d="M11 9H7.8C6.8 9 6 9.8 6 10.8V12.2C6 14.7 8 16.7 10.5 16.7H11" stroke="#ECA937" stroke-width="1.8" stroke-linecap="round" />
                <path d="M25 9H28.2C29.2 9 30 9.8 30 10.8V12.2C30 14.7 28 16.7 25.5 16.7H25" stroke="#ECA937" stroke-width="1.8" stroke-linecap="round" />
                <rect x="16" y="21.5" width="4" height="5" fill="#D59528" stroke="#18233E" stroke-width="1.5" />
                <rect x="12" y="26.5" width="12" height="3.2" rx="1.2" fill="#ECA937" stroke="#18233E" stroke-width="1.5" />
                <text x="18" y="16.4" text-anchor="middle" fill="#18233E" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="10.5">1</text>
              </svg>
              <strong class="ranking-prize-val"><span class="ranking-prize-rs">R$</span>17.957,90</strong>
            </div>

            <!-- 2nd Place Silver Medal Card -->
            <div class="ranking-prize-box other">
              <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                <path d="M7 14V18M5 16H9" stroke="#B7CEFA" stroke-width="1.4" stroke-linecap="round" />
                <circle cx="28" cy="24" r="1.4" fill="#B7CEFA" />
                <path d="M13 5L16.5 13H19.5L16 5H13Z" fill="#1C9A60" />
                <path d="M23 5L19.5 13H16.5L20 5H23Z" fill="#D94E37" />
                <circle cx="18" cy="21" r="8.5" fill="#D7E2F4" stroke="#0B193E" stroke-width="1.6" />
                <text x="18" y="24.6" text-anchor="middle" fill="#0B193E" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11">2</text>
              </svg>
              <strong class="ranking-prize-val"><span class="ranking-prize-rs">R$</span>10.774,74</strong>
            </div>

            <!-- 3rd Place Bronze Medal Card -->
            <div class="ranking-prize-box other">
              <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                <path d="M7 13V17M5 15H9" stroke="#E2A46D" stroke-width="1.4" stroke-linecap="round" />
                <circle cx="28" cy="24" r="1.4" fill="#E2A46D" />
                <path d="M13 5L16.5 13H19.5L16 5H13Z" fill="#1C9A60" />
                <path d="M23 5L19.5 13H16.5L20 5H23Z" fill="#D94E37" />
                <circle cx="18" cy="21" r="8.5" fill="#DF9C63" stroke="#0B193E" stroke-width="1.6" />
                <text x="18" y="24.6" text-anchor="middle" fill="#0B193E" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11">3</text>
              </svg>
              <strong class="ranking-prize-val"><span class="ranking-prize-rs">R$</span>7.183,16</strong>
            </div>
          </div>
        </div>

        <!-- Card 3: Live Top-10 Leaderboard Table -->
        <div class="ranking-board-card">
          <div class="ranking-rows-list" id="rankingRowsList">
            ${buildLeaderboardRowsHtml()}
          </div>
        </div>

        <!-- Controls Below Leaderboard -->
        <div class="ranking-meta-controls">
          <button type="button" class="ranking-prev-week-btn" id="btnToggleRankingWeek">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="${isPrevWeek ? 'M3 8H13M13 8L9 4M13 8L9 12' : 'M13 8H3M3 8L7 4M3 8L7 12'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>${isPrevWeek ? 'Semana atual' : 'Semana anterior'}</span>
          </button>
          <span class="ranking-updated-txt" id="rankingUpdatedTxt">Atualizado às ${updatedStr}</span>
        </div>

        <div class="ranking-pagination-row">
          <span class="ranking-page-range">POSIÇÕES ${rangeStart} A ${rangeEnd}</span>
          <div class="ranking-pager-pill">
            <button type="button" class="ranking-pager-btn" id="btnRankPrevPage" ${state.rankingPage <= 1 ? 'disabled' : ''} aria-label="Página anterior">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12.5 8H3.5M3.5 8L7.2 4.3M3.5 8L7.2 11.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <button type="button" class="ranking-pager-btn" id="btnRankNextPage" ${state.rankingPage >= totalPages ? 'disabled' : ''} aria-label="Próxima página">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3.5 8H12.5M12.5 8L8.8 4.3M12.5 8L8.8 11.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      ${footerHtml}
    `;

    // Clear previous intervals before starting fresh live timers
    if (rankingClockInterval) clearInterval(rankingClockInterval);
    if (rankingLiveSwapInterval) clearInterval(rankingLiveSwapInterval);

    if (!isPrevWeek) {
      // 1) Live 1-second Split-Flap / Slide-Down-Over Countdown Clock
      rankingClockInterval = setInterval(() => {
        if (state.activeTab !== 'ranking' || state.rankingWeek !== 'atual') {
          clearInterval(rankingClockInterval);
          return;
        }
        const nextDigits = getMondayCountdownDigits(new Date());
        nextDigits.forEach((d, idx) => {
          if (!lastRankingDigits || lastRankingDigits[idx] !== d) {
            const slot = viewSecondary.querySelector(`[data-dslot="${idx}"]`);
            if (slot) {
              const baseVal = slot.querySelector('.ranking-digit-val');
              const incoming = document.createElement('span');
              incoming.className = 'ranking-digit-incoming';
              incoming.textContent = d;
              slot.appendChild(incoming);
              setTimeout(() => {
                if (baseVal) baseVal.textContent = d;
                incoming.remove();
              }, 360);
            }
          }
        });
        lastRankingDigits = nextDigits;
      }, 1000);

      // 2) Live Leaderboard Row-Overtake FLIP Animation ("as vezes desce um sobre o outro ao vivo ali")
      rankingLiveSwapInterval = setInterval(() => {
        if (state.activeTab !== 'ranking' || state.rankingWeek !== 'atual' || state.rankingPage !== 1) {
          return;
        }
        const rowsContainer = document.getElementById('rankingRowsList');
        if (!rowsContainer) return;

        // Record current Y positions (FIRST)
        const prevRects = {};
        rowsContainer.querySelectorAll('.ranking-player-row').forEach((row) => {
          prevRects[row.dataset.playerUid] = row.getBoundingClientRect().top;
        });

        // Pick a contender among ranks 2..10 to win a high-stakes table and overtake the player directly above!
        const candidateIndices = [4, 6, 8, 9];
        const challengerIdx = candidateIndices[Math.floor(Math.random() * candidateIndices.length)];
        const aboveIdx = challengerIdx - 1;
        const challenger = RANKING_PLAYERS_LIVE[challengerIdx];
        const overtaken = RANKING_PLAYERS_LIVE[aboveIdx];
        if (!challenger || !overtaken) return;

        // Boost challenger slightly past overtaken player
        challenger.pts = overtaken.pts + Math.floor(45000 + Math.random() * 140000);
        RANKING_PLAYERS_LIVE.sort((a, b) => b.pts - a.pts);

        // Re-render rows (LAST)
        rowsContainer.innerHTML = buildLeaderboardRowsHtml();

        // Update timestamp
        const tNow = new Date();
        const updEl = document.getElementById('rankingUpdatedTxt');
        if (updEl) {
          updEl.textContent = `Atualizado às ${String(tNow.getHours()).padStart(2, '0')}:${String(tNow.getMinutes()).padStart(2, '0')}`;
        }

        // INVERT & PLAY smooth slide-over animation!
        rowsContainer.querySelectorAll('.ranking-player-row').forEach((row) => {
          const uid = row.dataset.playerUid;
          const oldTop = prevRects[uid];
          if (typeof oldTop !== 'number') return;
          const newTop = row.getBoundingClientRect().top;
          const deltaY = oldTop - newTop;
          if (Math.abs(deltaY) > 1) {
            row.classList.add(deltaY > 0 ? 'overtaking-up' : 'overtaken-down');
            row.style.transition = 'none';
            row.style.transform = `translateY(${deltaY}px)`;
            // Force reflow
            void row.offsetHeight;
            row.style.transition = 'transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.68s ease';
            row.style.transform = 'translateY(0)';
            setTimeout(() => {
              row.classList.remove('overtaking-up', 'overtaken-down');
              row.style.transition = '';
              row.style.transform = '';
            }, 720);
          }
        });
      }, 4500);
    }

    document.getElementById('rankingGoPerfilBtn')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('rankingPartyInviteBtn')?.addEventListener('click', () => document.getElementById('partyInviteBtn')?.click());
    document.getElementById('btnRankingPlayUp')?.addEventListener('click', () => {
      switchTab('jogar');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('btnToggleRankingWeek')?.addEventListener('click', () => {
      state.rankingWeek = isPrevWeek ? 'atual' : 'anterior';
      state.rankingPage = 1;
      renderSecondaryTab('ranking');
    });

    document.getElementById('btnRankPrevPage')?.addEventListener('click', () => {
      if (state.rankingPage > 1) {
        state.rankingPage--;
        renderSecondaryTab('ranking');
      }
    });

    document.getElementById('btnRankNextPage')?.addEventListener('click', () => {
      if (state.rankingPage < totalPages) {
        state.rankingPage++;
        renderSecondaryTab('ranking');
      }
    });

    viewSecondary.querySelector('.site-footer')?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-footer-action]');
      if (!target) return;
      e.preventDefault();
      const action = target.dataset.footerAction;
      const mainFooterLink = document.querySelector(`#siteFooter [data-footer-action="${action}"]`);
      mainFooterLink?.click();
    });
    return;
  }

  if (tab === 'torneios') {
    viewSecondary.classList.add('perfil-tab-active');
    const userName = state.user ? (state.user.name || 'Julio') : '';
    const userInitial = userName ? (userName.trim().charAt(0).toUpperCase() || 'J') : 'J';
    const footerHtml = document.getElementById('siteFooter')?.outerHTML || '';

    const subbarHtml = state.user
      ? `
        <div class="logged-in-subbar perfil-subbar-scroll">
          <div class="online-players-capsule">
            <div class="online-group-avatar">
              <svg class="online-group-svg" viewBox="0 0 24 24" fill="none">
                <circle cx="9.2" cy="8.5" r="2.7" fill="currentColor" />
                <path d="M4.2 16.5C4.2 14.2 6.3 12.7 9.2 12.7C12.1 12.7 14.2 14.2 14.2 16.5C14.2 17 13.8 17.3 13.3 17.3H5.1C4.6 17.3 4.2 17 4.2 16.5Z" fill="currentColor" />
                <circle cx="15.8" cy="9.4" r="2.1" fill="currentColor" opacity="0.82" />
                <path d="M14.5 13.3C16.9 13.4 18.8 14.6 18.8 16.6C18.8 17 18.5 17.3 18 17.3H15.4" fill="currentColor" opacity="0.82" />
              </svg>
              <span class="online-live-dot"></span>
            </div>
            <div class="online-players-label">
              <strong>2.994</strong> <span>jogadores online</span>
            </div>
          </div>

          <div class="friends-party-capsule">
            <button type="button" class="party-initial-btn" id="torneiosGoPerfilBtn" title="Seu perfil">${userInitial}</button>
            <button type="button" class="party-plus-btn" id="torneiosPartyInviteBtn" aria-label="Convidar amigo">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
                <line x1="8" y1="3" x2="8" y2="13" />
                <line x1="3" y1="8" x2="13" y2="8" />
              </svg>
            </button>
          </div>
        </div>
      `
      : '';

    const goldTrophy1Svg = `
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
        <path d="M7 4H17V9.8C17 12.56 14.76 14.8 12 14.8C9.24 14.8 7 12.56 7 9.8V4Z" fill="#E8AC3E" stroke="#18233E" stroke-width="1.4" />
        <path d="M7 6H4.8C4.1 6 3.6 6.5 3.6 7.2V8.2C3.6 10 5 11.4 6.8 11.4H7" stroke="#E8AC3E" stroke-width="1.6" stroke-linecap="round" />
        <path d="M17 6H19.2C19.9 6 20.4 6.5 20.4 7.2V8.2C20.4 10 19 11.4 17.2 11.4H17" stroke="#E8AC3E" stroke-width="1.6" stroke-linecap="round" />
        <rect x="10.6" y="14.6" width="2.8" height="3.4" fill="#D5982B" stroke="#18233E" stroke-width="1.2" />
        <rect x="7.8" y="18" width="8.4" height="2.4" rx="1" fill="#E8AC3E" stroke="#18233E" stroke-width="1.2" />
        <text x="12" y="11.2" text-anchor="middle" fill="#18233E" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="7.5">1</text>
      </svg>
    `;

    const hourglassSvg = (color) => `
      <svg width="12" height="13" viewBox="0 0 14 16" fill="none">
        <path d="M3 2H11M3 14H11M4 2V5.2L7 8L4 10.8V14M10 2V5.2L7 8L10 10.8V14" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `;

    const now = new Date();
    const tourneys = getDynamicTournaments(now);
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const twoDaysAgo = new Date(now.getTime() - 48 * 60 * 60 * 1000);

    let subTabContentHtml = '';
    if (state.torneiosSubTab === 'abertas') {
      subTabContentHtml = `
        <div class="torneios-tickets-stack" id="torneiosTicketsStack">
          ${tourneys.map((t) => {
            const isJoined = Boolean(state.joinedTourneys[t.id]);
            const regCount = t.baseRegistered + (isJoined ? 1 : 0);
            const hgColor = t.theme === 'green' ? '#091D50' : '#E8AC3E';

            return `
              <article class="tourney-ticket theme-${t.theme}" data-tourney-id="${t.id}">
                ${getWideTourneySvg(t.theme)}
                <div class="tourney-inner-grid">
                  <!-- Left Main Event Info -->
                  <div class="tourney-left-col">
                    <div class="tourney-meta-top">
                      <div class="tourney-badges-row">
                        <span class="tourney-day-pill" data-tourney-day="${t.id}">${t.dayBadge}</span>
                        <span class="tourney-time-text" data-tourney-time="${t.id}">${t.timeStr}</span>
                        <span class="tourney-format-pill">${t.format}</span>
                      </div>

                      <div class="tourney-players-row">
                        <span class="tourney-players-pill">
                          <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><use href="#icon-user-solid"></use></svg>
                          <span>${regCount}/${t.maxPlayers}</span>
                        </span>
                      </div>

                      <h3 class="tourney-title">${t.titleHtml}</h3>
                    </div>

                    <div>
                      <div class="tourney-steps-bar">
                        <span class="tourney-step-seg active"></span>
                        <span class="tourney-step-seg"></span>
                        <span class="tourney-step-seg"></span>
                        <span class="tourney-step-seg"></span>
                      </div>

                      <div class="tourney-reg-block ${t.inlineRegRow ? 'inline-row' : ''}">
                        <span class="tourney-reg-label">INSCRIÇÃO</span>
                        <span class="tourney-countdown-pill">
                          ${hourglassSvg(hgColor)}
                          <span data-tourney-countdown="${t.id}">${t.closeText}</span>
                        </span>
                      </div>

                      <div class="tourney-prize-footer">
                        <div>
                          <div class="tourney-prize-eyebrow">
                            ${goldTrophy1Svg}
                            <span>PREMIAÇÃO</span>
                          </div>
                          <div class="tourney-prize-amount">
                            <span class="tourney-prize-rs">R$</span>
                            <strong class="tourney-prize-num">${t.prizeFormatted}</strong>
                          </div>
                        </div>

                        <button type="button" class="tourney-more-btn" data-tourney-more="${t.id}">
                          <span>Saiba mais</span>
                          <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- Right Perforated Entry Stub -->
                  <div class="tourney-right-stub">
                    <div class="tourney-stub-price-group">
                      <div class="tourney-stub-price">
                        <span class="tourney-stub-rs">R$</span>
                        <strong class="tourney-stub-val">${t.entryMain}</strong>
                        <span class="tourney-stub-cents">${t.entryCents}</span>
                      </div>
                      <span class="tourney-stub-entrada">ENTRADA</span>
                      <div class="tourney-stub-taxa-row">
                        <span class="tourney-stub-dash"></span>
                        <span>Taxa <strong>R$ ${t.feeFormatted}</strong></span>
                        <span class="tourney-stub-dash"></span>
                      </div>
                    </div>

                    <button type="button" class="tourney-join-btn ${isJoined ? 'joined' : ''}" data-tourney-join="${t.id}">
                      ${isJoined ? 'Inscrito ✓' : 'Inscrever'}
                    </button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;
    } else if (state.torneiosSubTab === 'aovivo') {
      subTabContentHtml = `
        <div class="partidas-outer-card">
          <div class="partidas-inner-well">
            <h2 class="partidas-empty-title">Nenhum torneio<br>em andamento<br>agora.</h2>
            <p class="partidas-empty-sub">Os torneios aparecem aqui assim que as chaves começam.</p>
            <button type="button" class="partidas-find-btn" id="btnSwitchBackAbertas">
              <span>Ver inscrições abertas</span>
            </button>
          </div>
        </div>
      `;
    } else {
      subTabContentHtml = `
        <div class="partidas-outer-card">
          <div class="partidas-history-list">
            <div class="partida-record-card">
              <div class="partida-record-top">
                <div class="partida-game-info">
                  <svg class="partida-game-svg"><use href="#icon-truco-paulista"></use></svg>
                  <div>
                    <strong class="partida-game-name">Troféu do Veludo Verde</strong>
                    <span class="partida-game-meta">${formatShortDayMonth(yesterday)} • 23:00 • Dupla (256/256)</span>
                  </div>
                </div>
                <span class="partida-badge win">ENCERRADO</span>
              </div>
              <div class="partida-stats-grid">
                <div><span class="partida-stat-lbl">PREMIAÇÃO</span><strong class="partida-stat-val positive">R$ 5.000,00</strong></div>
                <div><span class="partida-stat-lbl">CAMPEÕES</span><strong class="partida-stat-val">ReiDoZap_SP</strong></div>
                <div><span class="partida-stat-lbl">ENTRADA</span><strong class="partida-stat-val">R$ 90,00</strong></div>
              </div>
            </div>

            <div class="partida-record-card">
              <div class="partida-record-top">
                <div class="partida-game-info">
                  <svg class="partida-game-svg"><use href="#icon-truco-paulista"></use></svg>
                  <div>
                    <strong class="partida-game-name">Serenata de Copacabana</strong>
                    <span class="partida-game-meta">${formatShortDayMonth(twoDaysAgo)} • 23:59 • Dupla (512/2048)</span>
                  </div>
                </div>
                <span class="partida-badge win">ENCERRADO</span>
              </div>
              <div class="partida-stats-grid">
                <div><span class="partida-stat-lbl">PREMIAÇÃO</span><strong class="partida-stat-val positive">R$ 350,00</strong></div>
                <div><span class="partida-stat-lbl">CAMPEÕES</span><strong class="partida-stat-val">Mineiro7Copas</strong></div>
                <div><span class="partida-stat-lbl">ENTRADA</span><strong class="partida-stat-val">R$ 9,00</strong></div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    viewSecondary.innerHTML = `
      <div class="torneios-page-wrap">
        ${subbarHtml}

        <!-- Game Category Title -->
        <div class="torneios-game-header">
          <svg class="section-game-icon"><use href="#icon-truco-paulista"></use></svg>
          <h1 class="section-title">Truco Paulista</h1>
        </div>

        <!-- 3-Tab Filter Row: [INSCRIÇÕES ABERTAS | AO VIVO]  [↺ HISTÓRICO] -->
        <div class="torneios-filter-bar">
          <div class="torneios-segmented-pill" role="tablist">
            <button type="button" class="torneios-seg-btn ${state.torneiosSubTab === 'abertas' ? 'active' : ''}" data-tourney-subtab="abertas">
              INSCRIÇÕES ABERTAS
            </button>
            <button type="button" class="torneios-seg-btn ${state.torneiosSubTab === 'aovivo' ? 'active' : ''}" data-tourney-subtab="aovivo">
              AO VIVO
            </button>
          </div>

          <button type="button" class="torneios-hist-btn ${state.torneiosSubTab === 'historico' ? 'active' : ''}" data-tourney-subtab="historico">
            <svg class="torneios-hist-icon" viewBox="0 0 20 20" fill="none">
              <path d="M3.5 10C3.5 6.41 6.41 3.5 10 3.5C13.59 3.5 16.5 6.41 16.5 10C16.5 13.59 13.59 16.5 10 16.5C7.6 16.5 5.5 15.2 4.38 13.25" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              <path d="M3.2 6.8V10.3H6.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M10 6.8V10.2L12.3 11.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>HISTÓRICO</span>
          </button>
        </div>

        ${subTabContentHtml}
      </div>
      ${footerHtml}
    `;

    // Start live 1-second countdown & dynamic day updater while on Torneios
    if (torneiosTickInterval) clearInterval(torneiosTickInterval);
    if (state.torneiosSubTab === 'abertas') {
      torneiosTickInterval = setInterval(() => {
        if (state.activeTab !== 'torneios' || state.torneiosSubTab !== 'abertas') {
          clearInterval(torneiosTickInterval);
          return;
        }
        const refreshed = getDynamicTournaments(new Date());
        refreshed.forEach((rt) => {
          const dayEl = viewSecondary.querySelector(`[data-tourney-day="${rt.id}"]`);
          const timeEl = viewSecondary.querySelector(`[data-tourney-time="${rt.id}"]`);
          const cdEl = viewSecondary.querySelector(`[data-tourney-countdown="${rt.id}"]`);
          if (dayEl && dayEl.textContent !== rt.dayBadge) dayEl.textContent = rt.dayBadge;
          if (timeEl && timeEl.textContent !== rt.timeStr) timeEl.textContent = rt.timeStr;
          if (cdEl && cdEl.textContent !== rt.closeText) cdEl.textContent = rt.closeText;
        });
      }, 1000);
    }

    document.getElementById('torneiosGoPerfilBtn')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('torneiosPartyInviteBtn')?.addEventListener('click', () => document.getElementById('partyInviteBtn')?.click());

    viewSecondary.querySelectorAll('[data-tourney-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.torneiosSubTab = btn.dataset.tourneySubtab;
        renderSecondaryTab('torneios');
      });
    });

    document.getElementById('btnSwitchBackAbertas')?.addEventListener('click', () => {
      state.torneiosSubTab = 'abertas';
      renderSecondaryTab('torneios');
    });

    document.getElementById('torneiosTicketsStack')?.addEventListener('click', (e) => {
      const moreBtn = e.target.closest('[data-tourney-more]');
      if (moreBtn) {
        const currentList = getDynamicTournaments(new Date());
        const t = currentList.find((item) => item.id === moreBtn.dataset.tourneyMore);
        if (!t) return;
        openModal(`
          <h3 class="modal-title">${t.titlePlain}</h3>
          <p class="modal-subtitle" style="margin-top:6px;">${t.dayBadge} às <strong>${t.timeStr}</strong> • Formato <strong>${t.format}</strong> • Máx. ${t.maxPlayers} duplas</p>
          <div class="modal-summary-box">
            <div class="summary-line prize-highlight"><span>Premiação Garantida</span><strong>R$ ${t.prizeFormatted}</strong></div>
            <div class="summary-line"><span>Entrada + Taxa</span><strong>R$ ${t.entryMain}${t.entryCents} + R$ ${t.feeFormatted}</strong></div>
            <div class="summary-line"><span>Encerramento</span><strong>${t.closeText}</strong></div>
            <div class="summary-line"><span>1º Lugar (55%)</span><strong>Premiação principal PIX</strong></div>
          </div>
          <button type="button" class="btn-primary-cream" id="btnCloseTourneyDetails">Fechar detalhes</button>
        `);
        document.getElementById('btnCloseTourneyDetails')?.addEventListener('click', closeModal);
        return;
      }

      const joinBtn = e.target.closest('[data-tourney-join]');
      if (joinBtn) {
        if (!state.user || !getPlayerToken()) {
          openAuthModal('register');
          return;
        }
        const currentList = getDynamicTournaments(new Date());
        const t = currentList.find((item) => item.id === joinBtn.dataset.tourneyJoin);
        if (!t) return;
        if (state.joinedTourneys[t.id]) {
          showNaipeToast(`Você já está inscrito no ${t.titlePlain}!`);
          return;
        }
        const totalCost = t.entryAmount + t.feeAmount;
        if (state.user.balance < totalCost) {
          openDepositDrawer();
          showNaipeToast(`Saldo necessário: R$ ${formatBRL(totalCost)} (Entrada + Taxa).`);
          return;
        }
        state.user.balance = Number((state.user.balance - totalCost).toFixed(2));
        state.joinedTourneys[t.id] = true;
        state.transactions.unshift({ label: `Inscrição • ${t.titlePlain}`, amount: -totalCost });
        syncAuthHeader();
        renderSecondaryTab('torneios');
        showNaipeToast(`Inscrição confirmada no ${t.titlePlain}!`);
      }
    });

    viewSecondary.querySelector('.site-footer')?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-footer-action]');
      if (!target) return;
      e.preventDefault();
      const action = target.dataset.footerAction;
      const mainFooterLink = document.querySelector(`#siteFooter [data-footer-action="${action}"]`);
      mainFooterLink?.click();
    });
    return;
  }

  if (tab === 'perfil') {
    viewSecondary.classList.add('perfil-tab-active');
    const userName = state.user.name || 'Julio';
    const userInitial = userName.trim().charAt(0).toUpperCase() || 'J';
    const balFormatted = formatBRL(state.user.balance || 0);
    const footerHtml = document.getElementById('siteFooter')?.outerHTML || '';

    const smsCardHtml = !state.user.phoneConfirmed
      ? `
        <div class="perfil-sms-card" id="perfilSmsCard">
          <div class="perfil-sms-top">
            <div class="perfil-sms-icon-circle">
              <svg width="22" height="24" viewBox="0 0 20 22" fill="none">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M10 1.8L3 4.8V10.4C3 15.05 5.98 19.38 10 20.6C14.02 19.38 17 15.05 17 10.4V4.8L10 1.8ZM8.95 13.95L6.3 11.3L7.55 10.05L8.95 11.45L12.55 7.85L13.8 9.1L8.95 13.95Z" fill="#15244A" />
              </svg>
            </div>
            <p class="perfil-sms-text">
              <strong>Confirme seu celular.</strong> A confirmação por SMS é exigida para sacar.
            </p>
          </div>
          <button type="button" class="perfil-sms-btn" id="btnConfirmPhoneSms">Confirmar celular</button>
        </div>
      `
      : '';

    viewSecondary.innerHTML = `
      <div class="perfil-page-wrap">
        <!-- Non-sticky Online Players & Party Row at top of Perfil -->
        <div class="logged-in-subbar perfil-subbar-scroll">
          <div class="online-players-capsule">
            <div class="online-group-avatar">
              <svg class="online-group-svg" viewBox="0 0 24 24" fill="none">
                <circle cx="9.2" cy="8.5" r="2.7" fill="currentColor" />
                <path d="M4.2 16.5C4.2 14.2 6.3 12.7 9.2 12.7C12.1 12.7 14.2 14.2 14.2 16.5C14.2 17 13.8 17.3 13.3 17.3H5.1C4.6 17.3 4.2 17 4.2 16.5Z" fill="currentColor" />
                <circle cx="15.8" cy="9.4" r="2.1" fill="currentColor" opacity="0.82" />
                <path d="M14.5 13.3C16.9 13.4 18.8 14.6 18.8 16.6C18.8 17 18.5 17.3 18 17.3H15.4" fill="currentColor" opacity="0.82" />
              </svg>
              <span class="online-live-dot"></span>
            </div>
            <div class="online-players-label">
              <strong>3.064</strong> <span>jogadores online</span>
            </div>
          </div>

          <div class="friends-party-capsule">
            <button type="button" class="party-initial-btn" title="Seu perfil">${userInitial}</button>
            <button type="button" class="party-plus-btn" id="perfilPartyInviteBtn" aria-label="Convidar amigo">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
                <line x1="8" y1="3" x2="8" y2="13" />
                <line x1="3" y1="8" x2="13" y2="8" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Hero Large Avatar + Halftone Backdrop + Username -->
        <div class="perfil-hero">
          <div class="perfil-hero-dots" aria-hidden="true"></div>
          <div class="perfil-big-avatar-ring">
            <div class="perfil-big-avatar-inner">
              <span class="perfil-big-initial">${userInitial}</span>
            </div>
          </div>
          <h1 class="perfil-username">${userName}</h1>
        </div>

        ${smsCardHtml}

        <!-- Depositar & Sacar Dual Action Buttons -->
        <div class="perfil-wallet-actions">
          <button type="button" class="perfil-action-btn perfil-btn-depositar" id="btnPerfilDepositar">
            <svg width="31" height="31" viewBox="0 0 32 32" fill="none">
              <!-- Top banknote + plus badge -->
              <rect x="6" y="7" width="14" height="8" rx="2" stroke="#F2E3C6" stroke-width="2" />
              <circle cx="13" cy="11" r="1.5" fill="#F2E3C6" />
              <circle cx="22.5" cy="9.5" r="4.5" fill="#F2E3C6" />
              <path d="M22.5 7.5V11.5M20.5 9.5H24.5" stroke="#118D4F" stroke-width="1.8" stroke-linecap="round" />
              <!-- Wallet body -->
              <rect x="4" y="13.5" width="22" height="13.5" rx="3.5" fill="#F2E3C6" />
              <rect x="20" y="18.2" width="6" height="4.2" rx="1.4" fill="#118D4F" />
              <circle cx="22" cy="20.3" r="1" fill="#F2E3C6" />
            </svg>
            <span>Depositar</span>
          </button>

          <button type="button" class="perfil-action-btn perfil-btn-sacar" id="btnPerfilSacar">
            <svg width="31" height="31" viewBox="0 0 32 32" fill="none">
              <!-- Coin with 4-point star above open palm -->
              <circle cx="18" cy="10" r="5.2" stroke="#0B2F84" stroke-width="2" />
              <path d="M18 7.3V12.7M15.3 10H20.7" stroke="#0B2F84" stroke-width="1.8" stroke-linecap="round" />
              <!-- Cuff + Open hand receiving -->
              <path d="M4.5 21.5L8.2 18.2L12.5 22.8L8.8 26.2L4.5 21.5Z" fill="#0B2F84" />
              <path d="M9.8 19.2C11.5 17.8 13.8 17.8 16.2 18.7H20.2C21.3 18.7 22.1 19.5 22.1 20.5C22.1 21.3 21.5 22 20.6 22.2L25.6 20.2C26.7 19.8 27.8 20.4 28 21.4C28.2 22.2 27.7 23 26.9 23.4L18.4 26.8C16.8 27.4 14.9 27.3 13.4 26.4L11.5 25.2" fill="#0B2F84" />
            </svg>
            <span>Sacar</span>
          </button>
        </div>

        <!-- 7-Row Cream Paper Menu List -->
        <div class="perfil-menu-card" id="perfilMenuList">
          <button type="button" class="perfil-menu-item" data-perfil-item="carteira">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M5.5 6L16.5 3.6L17.4 6H5.5Z" fill="currentColor" opacity="0.85" />
                <rect x="3.5" y="6.5" width="17" height="13" rx="3" fill="currentColor" />
                <rect x="15" y="11" width="5.5" height="4" rx="1.2" fill="#D5CDC0" />
                <circle cx="17" cy="13" r="1" fill="currentColor" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Carteira</span>
              <span class="perfil-menu-sub">Saldo R$ ${balFormatted}</span>
            </div>
            <svg class="perfil-menu-chevron" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>

          <button type="button" class="perfil-menu-item" data-perfil-item="recompensas">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M4 9.5C4 7 6 5.5 12 5.5C18 5.5 20 7 20 9.5V10.5H4V9.5Z" fill="currentColor" />
                <rect x="4" y="11.8" width="16" height="8.2" rx="2.2" fill="currentColor" />
                <rect x="7.4" y="5.7" width="1.5" height="14.3" fill="#D5CDC0" />
                <rect x="15.1" y="5.7" width="1.5" height="14.3" fill="#D5CDC0" />
                <rect x="10.4" y="9.6" width="3.2" height="4" rx="1" fill="#D5CDC0" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Recompensas</span>
              <span class="perfil-menu-sub">Check-in, missões e níveis</span>
            </div>
            <svg class="perfil-menu-chevron" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>

          <button type="button" class="perfil-menu-item" data-perfil-item="indique">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 7C10.2 4.2 7.2 4.4 7.2 6.3C7.2 7.4 8.6 7.8 12 7.8C15.4 7.8 16.8 7.4 16.8 6.3C16.8 4.4 13.8 4.2 12 7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                <rect x="4" y="7.8" width="16" height="3.6" rx="1.2" fill="currentColor" />
                <rect x="5.2" y="12.4" width="13.6" height="7.6" rx="1.8" fill="currentColor" />
                <rect x="11.1" y="7.8" width="1.8" height="12.2" fill="#D5CDC0" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Indique e ganhe</span>
              <span class="perfil-menu-sub">Seu código e suas indicações</span>
            </div>
            <svg class="perfil-menu-chevron" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>

          <button type="button" class="perfil-menu-item" data-perfil-item="partidas">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="5" y="4.5" width="14" height="16" rx="2.6" fill="currentColor" />
                <rect x="8.5" y="2.8" width="7" height="3.2" rx="1.2" fill="currentColor" stroke="#D5CDC0" stroke-width="1" />
                <path d="M8.3 10V15.5M10.8 10V15.5M13.3 10V15.5M15.7 10V15.5M7.4 14.4L16.6 11.1" stroke="#D5CDC0" stroke-width="1.5" stroke-linecap="round" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Partidas</span>
              <span class="perfil-menu-sub">Histórico e conferência da semente</span>
            </div>
            <svg class="perfil-menu-chevron" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>

          <button type="button" class="perfil-menu-item" data-perfil-item="cadastro">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="7.5" r="3.6" fill="currentColor" />
                <path d="M4.8 19.2C4.8 15.6 7.8 13.3 12 13.3C16.2 13.3 19.2 15.6 19.2 19.2C19.2 19.8 18.7 20.2 18.1 20.2H5.9C5.3 20.2 4.8 19.8 4.8 19.2Z" fill="currentColor" />
                <path d="M10.5 13.5L12 16.8L13.5 13.5" stroke="#D5CDC0" stroke-width="1.4" stroke-linejoin="round" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Perfil</span>
              <span class="perfil-menu-sub">Nome, apelido, celular e cadastro</span>
            </div>
            <svg class="perfil-menu-chevron" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>

          <button type="button" class="perfil-menu-item" data-perfil-item="preferencias">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <line x1="4.5" y1="8.5" x2="19.5" y2="8.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                <circle cx="14.5" cy="8.5" r="2.6" fill="#D5CDC0" stroke="currentColor" stroke-width="2" />
                <line x1="4.5" y1="15.5" x2="19.5" y2="15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                <circle cx="9.5" cy="15.5" r="2.6" fill="#D5CDC0" stroke="currentColor" stroke-width="2" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Preferências</span>
              <span class="perfil-menu-sub">Sons e modo da partida</span>
            </div>
            <svg class="perfil-menu-chevron" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>

          <button type="button" class="perfil-menu-item" data-perfil-item="atendimento">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M4.5 6.8C4.5 5.5 5.5 4.5 6.8 4.5H17.2C18.5 4.5 19.5 5.5 19.5 6.8V14.2C19.5 15.5 18.5 16.5 17.2 16.5H9.2L5.3 19.6C4.9 19.9 4.5 19.6 4.5 19.1V6.8Z" fill="currentColor" />
                <circle cx="9" cy="10.5" r="1.25" fill="#D5CDC0" />
                <circle cx="12" cy="10.5" r="1.25" fill="#D5CDC0" />
                <circle cx="15" cy="10.5" r="1.25" fill="#D5CDC0" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Atendimento</span>
              <span class="perfil-menu-sub">Fale com o suporte pelo chat</span>
            </div>
            <svg class="perfil-menu-chevron" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>

        <!-- Terracotta-Red Sair da conta button -->
        <button type="button" class="perfil-logout-btn" id="btnProfileLogout">
          <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
            <rect x="3" y="3" width="9.5" height="16" rx="2.2" fill="currentColor" />
            <path d="M10.5 11H18.5M18.5 11L15.6 8.1M18.5 11L15.6 13.9" stroke="#CC4B36" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M12.5 11H19M19 11L16 8M19 11L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Sair da conta</span>
        </button>
      </div>
      ${footerHtml}
    `;

    // Wire Perfil interactive buttons
    document.getElementById('btnPerfilDepositar')?.addEventListener('click', openDepositDrawer);
    document.getElementById('btnPerfilSacar')?.addEventListener('click', openWithdrawDrawer);

    document.getElementById('btnConfirmPhoneSms')?.addEventListener('click', () => {
      openPhoneVerificationModal('perfil');
    });

    document.getElementById('perfilPartyInviteBtn')?.addEventListener('click', () => {
      document.getElementById('partyInviteBtn')?.click();
    });

    document.getElementById('perfilMenuList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-perfil-item]');
      if (!btn) return;
      const item = btn.dataset.perfilItem;
      if (item === 'carteira') {
        switchTab('carteira');
        return;
      }
      if (item === 'recompensas') {
        switchTab('recompensas');
        return;
      }
      if (item === 'indique') {
        switchTab('indique');
        return;
      }
      if (item === 'partidas') {
        switchTab('partidas');
        return;
      }
      if (item === 'cadastro') {
        switchTab('perfil-dados');
        return;
      }
      if (item === 'preferencias') {
        switchTab('preferencias');
        return;
      }

      const menuModals = {
        recompensas: {
          title: 'Recompensas Naipe',
          body: 'Faça check-in diário e complete partidas de Truco, Cacheta ou Dominó para subir de nível e liberar bônus.'
        },
        indique: {
          title: 'Indique e Ganhe',
          body: `Seu código exclusivo: NAIPE-${userName.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'VIP'}. Ganhe bônus a cada amigo que depositar e jogar!`
        },
        partidas: {
          title: 'Histórico e Semente',
          body: 'Nenhuma partida finalizada ainda nesta sessão. Todas as mãos contam com hash SHA-256 para conferência pública da semente do baralho.'
        },
        preferencias: {
          title: 'Preferências de Jogo',
          body: 'Sons de mesa, vozes de Truco e confirmação de apostas estão habilitados.'
        },
        atendimento: {
          title: 'Atendimento via Chat',
          body: 'Suporte Naipe online 24h! Tempo médio de resposta atual: menos de 2 minutos.'
        }
      };

      const m = menuModals[item];
      if (m) {
        openModal(`
          <h3 class="modal-title">${m.title}</h3>
          <p class="modal-subtitle" style="margin-top:8px;line-height:1.5;">${m.body}</p>
          <button type="button" class="btn-primary-cream" id="btnCloseMenuModal">Fechar</button>
        `);
        document.getElementById('btnCloseMenuModal')?.addEventListener('click', closeModal);
      }
    });

    // Wire cloned footer inside Perfil view
    viewSecondary.querySelector('.site-footer')?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-footer-action]');
      if (!target) return;
      e.preventDefault();
      const action = target.dataset.footerAction;
      const mainFooterLink = document.querySelector(`#siteFooter [data-footer-action="${action}"]`);
      mainFooterLink?.click();
    });

    document.getElementById('btnProfileLogout')?.addEventListener('click', () => {
      setPlayerToken('');
      state.user = null;
      state.matches = [];
      state.withdrawals = [];
      state.transactions = [];
      syncAuthHeader();
      renderGames();
      switchTab('jogar');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showNaipeToast('Você saiu da conta.');
    });
    return;
  }

  if (tab === 'carteira') {
    viewSecondary.classList.add('perfil-tab-active', 'carteira-tab-active');
    const userName = state.user.name || 'Julio';
    const userInitial = userName.trim().charAt(0).toUpperCase() || 'J';
    const balFormatted = formatBRL(state.user.balance || 0);
    const bonusFormatted = formatBRL(state.user.bonus || 0);
    const footerHtml = document.getElementById('siteFooter')?.outerHTML || '';

    const smsCardHtml = !state.user.phoneConfirmed
      ? `
        <div class="perfil-sms-card" style="position:relative;z-index:2;margin-top:4px;">
          <div class="perfil-sms-top">
            <div class="perfil-sms-icon-circle">
              <!-- Smartphone outline icon matching Carteira reference -->
              <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
                <rect x="4.5" y="2.5" width="11" height="19" rx="2.4" stroke="#15244A" stroke-width="2" />
                <circle cx="10" cy="18.2" r="1" fill="#15244A" />
              </svg>
            </div>
            <p class="perfil-sms-text">
              <strong>Confirme seu celular para sacar.</strong> É rápido, por SMS.
            </p>
          </div>
          <button type="button" class="perfil-sms-btn" id="btnCarteiraConfirmSms">Confirmar celular</button>
        </div>
      `
      : '';

    viewSecondary.innerHTML = `
      <div class="carteira-page-wrap">
        <div class="carteira-bg-dots" aria-hidden="true"></div>

        <!-- Non-sticky Online Players & Party Row -->
        <div class="logged-in-subbar perfil-subbar-scroll" style="position:relative;z-index:2;">
          <div class="online-players-capsule">
            <div class="online-group-avatar">
              <svg class="online-group-svg" viewBox="0 0 24 24" fill="none">
                <circle cx="9.2" cy="8.5" r="2.7" fill="currentColor" />
                <path d="M4.2 16.5C4.2 14.2 6.3 12.7 9.2 12.7C12.1 12.7 14.2 14.2 14.2 16.5C14.2 17 13.8 17.3 13.3 17.3H5.1C4.6 17.3 4.2 17 4.2 16.5Z" fill="currentColor" />
                <circle cx="15.8" cy="9.4" r="2.1" fill="currentColor" opacity="0.82" />
                <path d="M14.5 13.3C16.9 13.4 18.8 14.6 18.8 16.6C18.8 17 18.5 17.3 18 17.3H15.4" fill="currentColor" opacity="0.82" />
              </svg>
              <span class="online-live-dot"></span>
            </div>
            <div class="online-players-label">
              <strong>3.034</strong> <span>jogadores online</span>
            </div>
          </div>

          <div class="friends-party-capsule">
            <button type="button" class="party-initial-btn" id="carteiraGoPerfilBtn" title="Seu perfil">${userInitial}</button>
            <button type="button" class="party-plus-btn" id="carteiraPartyInviteBtn" aria-label="Convidar amigo">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
                <line x1="8" y1="3" x2="8" y2="13" />
                <line x1="3" y1="8" x2="13" y2="8" />
              </svg>
            </button>
          </div>
        </div>

        ${smsCardHtml}

        <!-- Carteira Back Header + Vintage Postmark Cancellation Stamp -->
        <div class="carteira-header-row">
          <div class="carteira-title-left">
            <button type="button" class="carteira-back-btn" id="btnCarteiraBack" aria-label="Voltar para Perfil">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M15.5 10H4.5M4.5 10L9.2 5.3M4.5 10L9.2 14.7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <h1 class="carteira-heading">Carteira</h1>
          </div>

          <!-- Vintage Postal Cancellation Seal SVG (4 wavy lines + double concentric circle + script N) -->
          <svg class="carteira-postmark-svg" viewBox="0 0 112 58" fill="none" aria-hidden="true">
            <g transform="rotate(-6 56 29)">
              <path d="M4 20C11 16 18 24 25 20C32 16 39 24 46 20C51 17 55 20 58 21" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
              <path d="M3 26C10 22 17 30 24 26C31 22 38 30 45 26C50 23 54 26 57 27" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
              <path d="M4 32C11 28 18 36 25 32C32 28 39 36 46 32C51 29 55 32 58 33" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
              <path d="M5 38C12 34 19 42 26 38C33 34 40 42 47 38C52 35 55 37 58 38" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
              <circle cx="83" cy="28" r="22" stroke="currentColor" stroke-width="1.5" />
              <circle cx="83" cy="28" r="18" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3.2 2.4" />
              <circle cx="83" cy="28" r="14.2" stroke="currentColor" stroke-width="1.1" />
              <path d="M77.5 25.5C76.5 25.2 76.2 24 77 23C78 21.8 79.8 21.3 81.2 21.8L78.4 30.8C77.7 32.8 76 33.5 74.8 33.1M80.5 23L86.4 31.6L89.6 22.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </g>
          </svg>
        </div>

        <!-- Depositar & Sacar Dual Action Buttons -->
        <div class="perfil-wallet-actions" style="position:relative;z-index:2;">
          <button type="button" class="perfil-action-btn perfil-btn-depositar" id="btnCarteiraDepositar">
            <svg width="31" height="31" viewBox="0 0 32 32" fill="none">
              <rect x="6" y="7" width="14" height="8" rx="2" stroke="#F2E3C6" stroke-width="2" />
              <circle cx="13" cy="11" r="1.5" fill="#F2E3C6" />
              <circle cx="22.5" cy="9.5" r="4.5" fill="#F2E3C6" />
              <path d="M22.5 7.5V11.5M20.5 9.5H24.5" stroke="#118D4F" stroke-width="1.8" stroke-linecap="round" />
              <rect x="4" y="13.5" width="22" height="13.5" rx="3.5" fill="#F2E3C6" />
              <rect x="20" y="18.2" width="6" height="4.2" rx="1.4" fill="#118D4F" />
              <circle cx="22" cy="20.3" r="1" fill="#F2E3C6" />
            </svg>
            <span>Depositar</span>
          </button>

          <button type="button" class="perfil-action-btn perfil-btn-sacar" id="btnCarteiraSacar">
            <svg width="31" height="31" viewBox="0 0 32 32" fill="none">
              <circle cx="18" cy="10" r="5.2" stroke="#0B2F84" stroke-width="2" />
              <path d="M18 7.3V12.7M15.3 10H20.7" stroke="#0B2F84" stroke-width="1.8" stroke-linecap="round" />
              <path d="M4.5 21.5L8.2 18.2L12.5 22.8L8.8 26.2L4.5 21.5Z" fill="#0B2F84" />
              <path d="M9.8 19.2C11.5 17.8 13.8 17.8 16.2 18.7H20.2C21.3 18.7 22.1 19.5 22.1 20.5C22.1 21.3 21.5 22 20.6 22.2L25.6 20.2C26.7 19.8 27.8 20.4 28 21.4C28.2 22.2 27.7 23 26.9 23.4L18.4 26.8C16.8 27.4 14.9 27.3 13.4 26.4L11.5 25.2" fill="#0B2F84" />
            </svg>
            <span>Sacar</span>
          </button>
        </div>

        <!-- Bright Warm Parchment Card: SEU SALDO & SALDO BÔNUS -->
        <div class="carteira-parchment-card">
          <div class="carteira-balance-block">
            <!-- Playing Card with Spade + Poker Chip Icon -->
            <svg class="carteira-balance-icon" viewBox="0 0 46 46" fill="none">
              <g transform="rotate(-11 19 22)">
                <rect x="6" y="7" width="24" height="29" rx="3.8" fill="currentColor" />
                <path d="M11 12.5H14.5M11 12.5V16" stroke="#EFE7D4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M18 16.2C15.5 19.2 13.8 20.7 13.8 22.6C13.8 24.1 15 25.2 16.3 25.2C17 25.2 17.5 24.9 17.8 24.5L16.8 27.2H19.2L18.2 24.5C18.5 24.9 19 25.2 19.7 25.2C21 25.2 22.2 24.1 22.2 22.6C22.2 20.7 20.5 19.2 18 16.2Z" fill="#EFE7D4" />
              </g>
              <circle cx="32.5" cy="31.5" r="10.2" fill="#EFE7D4" />
              <circle cx="32.5" cy="31.5" r="8.5" stroke="currentColor" stroke-width="2" />
              <circle cx="32.5" cy="31.5" r="5.3" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.6 2" />
              <circle cx="32.5" cy="31.5" r="2.1" fill="currentColor" />
            </svg>

            <div class="carteira-balance-info">
              <span class="carteira-balance-eyebrow">SEU SALDO</span>
              <div class="carteira-balance-value">R$ ${balFormatted}</div>
              <p class="carteira-balance-desc">Disponível para jogar e sacar.</p>
            </div>
          </div>

          <hr class="carteira-parchment-divider" />

          <div class="carteira-balance-block">
            <!-- Tilted Perforated Bonus Ticket with Spade Icon -->
            <svg class="carteira-balance-icon" viewBox="0 0 46 46" fill="none" style="margin-top:12px;">
              <g transform="rotate(-12 23 23)">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M6 13.5C6 12.1 7.1 11 8.5 11H37.5C38.9 11 40 12.1 40 13.5V19.2C38.2 19.6 36.9 21.1 36.9 23C36.9 24.9 38.2 26.4 40 26.8V32.5C40 33.9 38.9 35 37.5 35H8.5C7.1 35 6 33.9 6 32.5V26.8C7.8 26.4 9.1 24.9 9.1 23C9.1 21.1 7.8 19.6 6 19.2V13.5Z" fill="currentColor" />
                <line x1="29.5" y1="13.5" x2="29.5" y2="32.5" stroke="#EFE7D4" stroke-width="2" stroke-dasharray="2.6 2.6" stroke-linecap="round" />
                <path d="M18.5 16.5C15.8 19.8 14 21.3 14 23.4C14 25 15.2 26.1 16.6 26.1C17.4 26.1 17.9 25.8 18.3 25.3L17.2 28.2H19.8L18.7 25.3C19.1 25.8 19.6 26.1 20.4 26.1C21.8 26.1 23 25 23 23.4C23 21.3 21.2 19.8 18.5 16.5Z" fill="#EFE7D4" />
              </g>
            </svg>

            <div class="carteira-balance-info">
              <span class="carteira-balance-eyebrow bonus-eyebrow">SALDO BÔNUS</span>
              <div class="carteira-balance-value">R$ ${bonusFormatted}</div>
              <p class="carteira-balance-desc muted">Crédito promocional. Não disponível para saque.</p>
            </div>
          </div>
        </div>

        <!-- 2-Row Cream Menu Card: Saques & Extrato -->
        <div class="perfil-menu-card" style="margin-top:18px;">
          <button type="button" class="perfil-menu-item" id="btnCarteiraSaques">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 15.5V5.5M12 5.5L7.8 9.7M12 5.5L16.2 9.7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <line x1="6.5" y1="18.8" x2="17.5" y2="18.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Saques</span>
              <span class="perfil-menu-sub">Seus pedidos e a situação de cada um</span>
            </div>
            <svg class="perfil-menu-chevron" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>

          <button type="button" class="perfil-menu-item" id="btnCarteiraExtrato">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="6.2" cy="7.5" r="1.3" fill="currentColor" />
                <line x1="10" y1="7.5" x2="18.5" y2="7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                <circle cx="6.2" cy="12" r="1.3" fill="currentColor" />
                <line x1="10" y1="12" x2="18.5" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                <circle cx="6.2" cy="16.5" r="1.3" fill="currentColor" />
                <line x1="10" y1="16.5" x2="18.5" y2="16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Extrato</span>
              <span class="perfil-menu-sub">Todas as movimentações do saldo</span>
            </div>
            <svg class="perfil-menu-chevron" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </div>
      ${footerHtml}
    `;

    document.getElementById('btnCarteiraBack')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('carteiraGoPerfilBtn')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('carteiraPartyInviteBtn')?.addEventListener('click', () => document.getElementById('partyInviteBtn')?.click());
    document.getElementById('btnCarteiraDepositar')?.addEventListener('click', openDepositDrawer);
    document.getElementById('btnCarteiraSacar')?.addEventListener('click', openWithdrawDrawer);

    document.getElementById('btnCarteiraConfirmSms')?.addEventListener('click', () => {
      openPhoneVerificationModal('carteira');
    });

    document.getElementById('btnCarteiraSaques')?.addEventListener('click', () => {
      const wRows = state.withdrawals.length
        ? `<div class="modal-summary-box" style="margin-top:12px;">${state.withdrawals.map((w) => `
            <div class="summary-line">
              <span>${w.dateStr} • ${w.keyLabel}</span>
              <strong style="color:#39DF90;">R$ ${formatBRL(w.amount)} (${w.status})</strong>
            </div>
          `).join('')}</div>`
        : '<p class="modal-subtitle" style="margin-top:8px;line-height:1.5;">Você ainda não possui pedidos de saque registrados nesta sessão.</p>';
      openModal(`
        <h3 class="modal-title">Meus Saques</h3>
        ${wRows}
        <button type="button" class="btn-primary-cream" id="btnCloseSaques">Fechar</button>
      `);
      document.getElementById('btnCloseSaques')?.addEventListener('click', closeModal);
    });

    document.getElementById('btnCarteiraExtrato')?.addEventListener('click', () => {
      const rows = state.transactions.length
        ? state.transactions.map((tx) => {
            const isCredit = tx.amount >= 0;
            const color = isCredit ? '#39DF90' : '#F3A89E';
            const prefix = isCredit ? '+ ' : '- ';
            return `<div class="summary-line"><span>${tx.label}</span><strong style="color:${color};">${prefix}R$ ${formatBRL(Math.abs(tx.amount))}</strong></div>`;
          }).join('')
        : '<p style="font-size:13.5px;color:#C3D1EE;">Nenhuma movimentação registrada ainda.</p>';
      openModal(`
        <h3 class="modal-title">Extrato da Carteira</h3>
        <div class="modal-summary-box" style="margin-top:12px;">${rows}</div>
        <button type="button" class="btn-primary-cream" id="btnCloseExtrato">Fechar</button>
      `);
      document.getElementById('btnCloseExtrato')?.addEventListener('click', closeModal);
    });

    viewSecondary.querySelector('.site-footer')?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-footer-action]');
      if (!target) return;
      e.preventDefault();
      const action = target.dataset.footerAction;
      const mainFooterLink = document.querySelector(`#siteFooter [data-footer-action="${action}"]`);
      mainFooterLink?.click();
    });
    return;
  }

  if (tab === 'recompensas') {
    viewSecondary.classList.add('perfil-tab-active', 'carteira-tab-active');
    const userName = state.user.name || 'Julio';
    const userInitial = userName.trim().charAt(0).toUpperCase() || 'J';
    const checkedIn = Boolean(state.user.checkedInToday);
    const footerHtml = document.getElementById('siteFooter')?.outerHTML || '';

    const todayStampSvg = checkedIn
      ? `
        <svg class="checkin-stamp-svg" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="27" stroke="#15834A" stroke-width="1.5" />
          <circle cx="32" cy="32" r="23.5" stroke="#15834A" stroke-width="1.2" stroke-dasharray="3.2 2.4" />
          <text x="32" y="35.5" text-anchor="middle" transform="rotate(-5 32 32)" fill="#15834A" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="10.5">FEITO ✓</text>
        </svg>
      `
      : `
        <svg class="checkin-stamp-svg" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="27" stroke="#26396A" stroke-width="1.5" />
          <circle cx="32" cy="32" r="23.5" stroke="#26396A" stroke-width="1.2" stroke-dasharray="3.2 2.4" />
          <g transform="rotate(-5 32 32)">
            <text x="32" y="29.5" text-anchor="middle" fill="#1E3163" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="8.2">A</text>
            <text x="32" y="39.5" text-anchor="middle" fill="#1E3163" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="8.1">MARCAR</text>
          </g>
        </svg>
      `;

    viewSecondary.innerHTML = `
      <div class="recomp-page-wrap">
        <div class="recomp-bg-dots" aria-hidden="true"></div>

        <!-- Non-sticky Online Players & Party Row -->
        <div class="logged-in-subbar perfil-subbar-scroll" style="position:relative;z-index:2;">
          <div class="online-players-capsule">
            <div class="online-group-avatar">
              <svg class="online-group-svg" viewBox="0 0 24 24" fill="none">
                <circle cx="9.2" cy="8.5" r="2.7" fill="currentColor" />
                <path d="M4.2 16.5C4.2 14.2 6.3 12.7 9.2 12.7C12.1 12.7 14.2 14.2 14.2 16.5C14.2 17 13.8 17.3 13.3 17.3H5.1C4.6 17.3 4.2 17 4.2 16.5Z" fill="currentColor" />
                <circle cx="15.8" cy="9.4" r="2.1" fill="currentColor" opacity="0.82" />
                <path d="M14.5 13.3C16.9 13.4 18.8 14.6 18.8 16.6C18.8 17 18.5 17.3 18 17.3H15.4" fill="currentColor" opacity="0.82" />
              </svg>
              <span class="online-live-dot"></span>
            </div>
            <div class="online-players-label">
              <strong>2.994</strong> <span>jogadores online</span>
            </div>
          </div>

          <div class="friends-party-capsule">
            <button type="button" class="party-initial-btn" id="recompGoPerfilBtn" title="Seu perfil">${userInitial}</button>
            <button type="button" class="party-plus-btn" id="recompPartyInviteBtn" aria-label="Convidar amigo">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
                <line x1="8" y1="3" x2="8" y2="13" />
                <line x1="3" y1="8" x2="13" y2="8" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Heading: Recompensas -->
        <h1 class="recomp-main-heading">Recompensas</h1>

        <!-- Level 0 Novato / Next Prize Bronze I Capsule -->
        <div class="recomp-level-banner">
          <div class="recomp-level-left">
            <span class="recomp-level-eyebrow">NÍVEL 0</span>
            <strong class="recomp-level-name">Novato</strong>
            <div class="recomp-level-bar-row">
              <div class="recomp-level-track">
                <div class="recomp-level-fill" style="width:${checkedIn ? '15%' : '0%'};"></div>
              </div>
              <span class="recomp-level-pct">${checkedIn ? '15%' : '0%'}</span>
            </div>
          </div>

          <div class="recomp-next-prize-card">
            <div>
              <span class="recomp-next-eyebrow">PRÓXIMO PRÊMIO</span>
              <strong class="recomp-next-division">Bronze I</strong>
              <span class="recomp-next-amount">R$ 1,40</span>
            </div>
            <img src="/stamp-chest.png" alt="Baú Bronze I" class="recomp-mini-chest" />
          </div>
        </div>

        <!-- Card 1: Check-in diário -->
        <div class="recomp-paper-card">
          <div class="recomp-card-header">
            <img src="/stamp-calendar.png" alt="Calendário" class="recomp-stamp-sm" />
            <div>
              <h2 class="recomp-card-title">Check-in diário</h2>
              <p class="recomp-streak-sub">
                <svg width="14" height="16" viewBox="0 0 16 18" fill="none">
                  <path d="M8.6 1.2C8.9 4.2 6.2 5.7 5.2 7.8C4.4 9.5 5.1 11.4 6.6 12.1C5.9 10.6 6.8 9.1 8.1 8.2C8.3 10.1 9.8 11.2 9.5 13.2C9.3 14.4 8.3 15.4 7.1 15.8C10.5 16.3 13.5 13.7 13.5 10.1C13.5 6.4 10.6 3.5 8.6 1.2ZM4.1 6.8C2.8 8.3 2.3 10.1 2.7 11.9C3.1 13.8 4.5 15.2 6.3 15.7C4.7 14.7 3.9 12.8 4.3 10.8C4.5 9.4 4.7 8 4.1 6.8Z" fill="#D85B3C" />
                </svg>
                <span>${checkedIn ? '1 dia seguido' : '0 dias seguidos'}</span>
              </p>
            </div>
          </div>

          <div class="checkin-days-grid">
            <!-- Yesterday: PERDIDO (dynamic date!) -->
            <div class="checkin-day-box">
              <span class="checkin-day-date">${formatShortDayMonth(new Date(Date.now() - 86400000))}</span>
              <svg class="checkin-stamp-svg" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="27" stroke="#B65541" stroke-width="1.5" />
                <circle cx="32" cy="32" r="23.5" stroke="#B65541" stroke-width="1.2" stroke-dasharray="3.2 2.4" />
                <text x="32" y="35" text-anchor="middle" transform="rotate(6 32 32)" fill="#B65541" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="8.4">PERDIDO</text>
              </svg>
            </div>

            <!-- Today: A MARCAR (dynamic date!) -->
            <div class="checkin-day-box today">
              <span class="checkin-day-date">${formatShortDayMonth(new Date())}</span>
              ${todayStampSvg}
            </div>

            <!-- Tomorrow: LOCKED (dynamic date!) -->
            <div class="checkin-day-box">
              <span class="checkin-day-date">${formatShortDayMonth(new Date(Date.now() + 86400000))}</span>
              <svg class="checkin-stamp-svg" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="27" stroke="#26396A" stroke-width="1.5" />
                <circle cx="32" cy="32" r="23.5" stroke="#26396A" stroke-width="1.2" stroke-dasharray="3.2 2.4" />
                <rect x="25.5" y="31" width="13" height="10" rx="2" stroke="#1E3163" stroke-width="2" />
                <path d="M28.5 31V27.8C28.5 25.9 30.1 24.3 32 24.3C33.9 24.3 35.5 25.9 35.5 27.8V31" stroke="#1E3163" stroke-width="2" stroke-linecap="round" />
                <circle cx="32" cy="35.8" r="1.2" fill="#1E3163" />
              </svg>
            </div>
          </div>

          <button type="button" class="recomp-navy-btn ${checkedIn ? 'done' : ''}" id="btnDoCheckin">
            ${checkedIn ? 'Check-in realizado ✓' : 'Fazer check-in'}
          </button>
        </div>

        <!-- Card 2: Missão disponível -->
        <div class="recomp-paper-card">
          <div class="recomp-card-header">
            <img src="/stamp-mission.png" alt="Missão" class="recomp-stamp-lg" />
            <h2 class="recomp-card-title">Missão disponível</h2>
          </div>

          <div class="mission-body-split">
            <div class="mission-main-copy">
              <h3 class="mission-headline">Jogue R$10 e ganhe<br>R$20</h3>
              <p class="mission-desc">Se divirta nas nossas mesas jogando R$10 e ganhe R$20 para jogar mais!</p>
            </div>

            <div class="mission-reward-box">
              <strong class="mission-reward-val">R$ 20,00</strong>
              <span class="mission-reward-sub">Saldo bônus</span>
            </div>
          </div>

          <span class="mission-progress-label">R$ ${formatBRL(Math.min(10, state.user.wageredTotal || 0))} de R$ 10,00</span>
          <div class="mission-progress-track">
            <div style="height:100%;width:${Math.min(100, ((state.user.wageredTotal || 0) / 10) * 100)}%;background:#108E4F;border-radius:99px;"></div>
          </div>
        </div>

        <!-- Card 3: Indique e ganhe -->
        <div class="recomp-paper-card">
          <div class="indique-top-row">
            <img src="/stamp-chest.png" alt="Baú Indique e ganhe" class="recomp-stamp-lg" />
            <div class="indique-copy">
              <h2 class="recomp-card-title">Indique e ganhe</h2>
              <p class="indique-desc">Chame seus amigos para o Naipe com o seu código.</p>
            </div>
          </div>

          <button type="button" class="recomp-code-btn" id="btnRecompVerCodigo">
            <span>Ver meu código</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>

        <!-- Card 4: Jornada Interactive Watercolor Map -->
        <div class="recomp-paper-card jornada-card">
          <div class="jornada-top-bar">
            <h2 class="jornada-heading">Jornada</h2>
            <div class="jornada-filter-group">
              <label class="jornada-filter-label" for="jornadaDivisionSelect">Explorar divisões</label>
              <div class="jornada-select-wrap">
                <select id="jornadaDivisionSelect" class="jornada-select">
                  <option value="all">Meu caminho</option>
                  <option value="serra">Novato · Serra Gaúcha, RS</option>
                  <option value="ouropreto">Bronze · Ouro Preto, MG</option>
                </select>
                <svg class="jornada-select-arrow" viewBox="0 0 16 16" fill="none">
                  <path d="M3.5 6L8 10.5L12.5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          <div class="jornada-maps-stack" id="jornadaMapsStack">
            <img src="/jornada-serra.png" alt="Novato · Serra Gaúcha, RS" class="jornada-biome-img" id="biomeSerraImg" />
            <div class="jornada-biome-divider" id="biomeDivider"></div>
            <div id="biomeOuroPretoWrap">
              <img src="/jornada-ouropreto.png" alt="Bronze · Ouro Preto, MG" class="jornada-biome-img" id="biomeOuroPretoImg" />
              <div class="jornada-bronze5-tail">
                <div class="jornada-node-lock-circle">
                  <img src="/stamp-chest.png" alt="Bronze V" />
                  <span class="jornada-lock-pill">
                    <svg width="11" height="12" viewBox="0 0 12 14" fill="none">
                      <rect x="2" y="6" width="8" height="6" rx="1.2" stroke="#F5EFE2" stroke-width="1.5" />
                      <path d="M3.8 6V4.2C3.8 3 4.8 2 6 2C7.2 2 8.2 3 8.2 4.2V6" stroke="#F5EFE2" stroke-width="1.5" stroke-linecap="round" />
                    </svg>
                  </span>
                </div>
                <div class="jornada-locked-card">
                  <span class="jornada-locked-tag">BLOQUEADO</span>
                  <strong class="jornada-locked-title">Bronze V</strong>
                  <span class="jornada-locked-val">R$ 1,05</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      ${footerHtml}
    `;

    document.getElementById('recompGoPerfilBtn')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('recompPartyInviteBtn')?.addEventListener('click', () => document.getElementById('partyInviteBtn')?.click());

    document.getElementById('btnDoCheckin')?.addEventListener('click', () => {
      if (!state.user.checkedInToday) {
        state.user.checkedInToday = true;
        renderSecondaryTab('recompensas');
        showNaipeToast('Check-in diário realizado! +XP na Jornada.');
      }
    });

    document.getElementById('btnRecompVerCodigo')?.addEventListener('click', () => {
      switchTab('indique');
    });

    document.getElementById('jornadaDivisionSelect')?.addEventListener('change', (e) => {
      const val = e.target.value;
      const serra = document.getElementById('biomeSerraImg');
      const div = document.getElementById('biomeDivider');
      const ouro = document.getElementById('biomeOuroPretoWrap');
      if (val === 'serra') {
        serra?.classList.remove('hidden');
        div?.classList.add('hidden');
        ouro?.classList.add('hidden');
      } else if (val === 'ouropreto') {
        serra?.classList.add('hidden');
        div?.classList.add('hidden');
        ouro?.classList.remove('hidden');
      } else {
        serra?.classList.remove('hidden');
        div?.classList.remove('hidden');
        ouro?.classList.remove('hidden');
      }
    });

    viewSecondary.querySelector('.site-footer')?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-footer-action]');
      if (!target) return;
      e.preventDefault();
      const action = target.dataset.footerAction;
      const mainFooterLink = document.querySelector(`#siteFooter [data-footer-action="${action}"]`);
      mainFooterLink?.click();
    });
    return;
  }

  if (tab === 'indique') {
    viewSecondary.classList.add('perfil-tab-active');
    const userName = state.user.name || 'Julio';
    const userInitial = userName.trim().charAt(0).toUpperCase() || 'J';
    const refCode = state.user.refCode || '4XBZ4PVQ';
    const refLink = `https://naipe.com.br/?c=${refCode}`;
    const footerHtml = document.getElementById('siteFooter')?.outerHTML || '';

    const copySquaresSvg = `
      <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
        <rect x="6" y="6" width="9" height="9" rx="2" stroke="currentColor" stroke-width="1.6" />
        <path d="M12 6V4.6C12 3.72 11.28 3 10.4 3H4.6C3.72 3 3 3.72 3 4.6V10.4C3 11.28 3.72 12 4.6 12H6" stroke="currentColor" stroke-width="1.6" />
      </svg>
    `;

    viewSecondary.innerHTML = `
      <div class="indique-page-wrap">
        <div class="indique-bg-dots" aria-hidden="true"></div>

        <!-- Non-sticky Online Players & Party Row -->
        <div class="logged-in-subbar perfil-subbar-scroll" style="position:relative;z-index:2;">
          <div class="online-players-capsule">
            <div class="online-group-avatar">
              <svg class="online-group-svg" viewBox="0 0 24 24" fill="none">
                <circle cx="9.2" cy="8.5" r="2.7" fill="currentColor" />
                <path d="M4.2 16.5C4.2 14.2 6.3 12.7 9.2 12.7C12.1 12.7 14.2 14.2 14.2 16.5C14.2 17 13.8 17.3 13.3 17.3H5.1C4.6 17.3 4.2 17 4.2 16.5Z" fill="currentColor" />
                <circle cx="15.8" cy="9.4" r="2.1" fill="currentColor" opacity="0.82" />
                <path d="M14.5 13.3C16.9 13.4 18.8 14.6 18.8 16.6C18.8 17 18.5 17.3 18 17.3H15.4" fill="currentColor" opacity="0.82" />
              </svg>
              <span class="online-live-dot"></span>
            </div>
            <div class="online-players-label">
              <strong>2.994</strong> <span>jogadores online</span>
            </div>
          </div>

          <div class="friends-party-capsule">
            <button type="button" class="party-initial-btn" id="indiqueGoPerfilBtn" title="Seu perfil">${userInitial}</button>
            <button type="button" class="party-plus-btn" id="indiquePartyInviteBtn" aria-label="Convidar amigo">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
                <line x1="8" y1="3" x2="8" y2="13" />
                <line x1="3" y1="8" x2="13" y2="8" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Back Button + 2-Line Heading -->
        <div class="indique-hero-row">
          <button type="button" class="carteira-back-btn" id="btnIndiqueBack" aria-label="Voltar para Perfil">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15.5 10H4.5M4.5 10L9.2 5.3M4.5 10L9.2 14.7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <h1 class="indique-main-heading">Indique e<br>ganhe</h1>
        </div>

        <!-- Card 1: Indique seus amigos -->
        <div class="indique-main-card">
          <div class="indique-card-head">
            <img src="/stamp-chest.png" alt="Baú de moedas" class="indique-chest-img" />
            <div>
              <h2 class="indique-card-title">Indique seus<br>amigos</h2>
              <p class="indique-card-sub">Passe seu código adiante para seus amigos jogarem no Naipe.</p>
            </div>
          </div>

          <div class="indique-dashed-box">
            <span class="indique-dashed-eyebrow">SEU CÓDIGO DE INDICAÇÃO</span>
            <p class="indique-dashed-desc">Quem se cadastrar pelo seu link já chega com o código preenchido.</p>

            <!-- Copy Code Box -->
            <div class="indique-copy-field">
              <div class="indique-copy-left">
                <svg class="indique-field-icon" viewBox="0 0 24 24" fill="none">
                  <path d="M12 7C10.2 4.2 7.2 4.4 7.2 6.3C7.2 7.4 8.6 7.8 12 7.8C15.4 7.8 16.8 7.4 16.8 6.3C16.8 4.4 13.8 4.2 12 7Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
                  <rect x="4" y="7.8" width="16" height="3.5" rx="1.1" fill="currentColor" />
                  <rect x="5.2" y="12.3" width="13.6" height="7.5" rx="1.7" fill="currentColor" />
                  <rect x="11.1" y="7.8" width="1.8" height="12" fill="#D5CEC1" />
                </svg>
                <div class="indique-field-texts">
                  <span class="indique-field-label">CÓDIGO</span>
                  <strong class="indique-field-val mono">${refCode}</strong>
                </div>
              </div>
              <button type="button" class="indique-copy-btn" id="btnCopyRefCodeNow">
                ${copySquaresSvg}
                <span>Copiar</span>
              </button>
            </div>

            <!-- Copy Link Box -->
            <div class="indique-copy-field">
              <div class="indique-copy-left">
                <svg class="indique-field-icon" viewBox="0 0 24 24" fill="none">
                  <circle cx="10" cy="8" r="3.4" stroke="currentColor" stroke-width="1.8" />
                  <path d="M4 18.5C4 15.5 6.6 13.5 10 13.5C11.3 13.5 12.5 13.8 13.5 14.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                  <path d="M18 14.5V19.5M15.5 17H20.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                </svg>
                <div class="indique-field-texts">
                  <span class="indique-field-label">LINK</span>
                  <strong class="indique-field-val">${refLink}</strong>
                </div>
              </div>
              <button type="button" class="indique-copy-btn" id="btnCopyRefLinkNow">
                ${copySquaresSvg}
                <span>Copiar</span>
              </button>
            </div>
          </div>

          <p class="indique-footnote">
            As condições do prêmio ainda não foram definidas. Seu código já vale para o cadastro.
          </p>
        </div>

        <!-- Card 2: Suas indicações -->
        <div class="indique-list-card">
          <h2 class="indique-card-title" style="font-size:22px;">Suas indicações</h2>
          <p class="indique-list-empty">Ninguém se cadastrou com o seu código ainda.</p>
        </div>
      </div>
      ${footerHtml}
    `;

    document.getElementById('btnIndiqueBack')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('indiqueGoPerfilBtn')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('indiquePartyInviteBtn')?.addEventListener('click', () => document.getElementById('partyInviteBtn')?.click());

    document.getElementById('btnCopyRefCodeNow')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(refCode).catch(() => {});
      showNaipeToast('Código copiado!');
    });

    document.getElementById('btnCopyRefLinkNow')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(refLink).catch(() => {});
      showNaipeToast('Link de indicação copiado!');
    });

    viewSecondary.querySelector('.site-footer')?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-footer-action]');
      if (!target) return;
      e.preventDefault();
      const action = target.dataset.footerAction;
      const mainFooterLink = document.querySelector(`#siteFooter [data-footer-action="${action}"]`);
      mainFooterLink?.click();
    });
    return;
  }

  if (tab === 'partidas') {
    viewSecondary.classList.add('perfil-tab-active', 'carteira-tab-active');
    const userName = state.user.name || 'Julio';
    const userInitial = userName.trim().charAt(0).toUpperCase() || 'J';
    const footerHtml = document.getElementById('siteFooter')?.outerHTML || '';

    const hasMatches = state.matches.length > 0;

    const matchesBodyHtml = !hasMatches
      ? `
        <div class="partidas-outer-card">
          <div class="partidas-inner-well">
            <h2 class="partidas-empty-title">Sua história<br>começa na<br>próxima mesa.</h2>
            <p class="partidas-empty-sub">As partidas aparecem aqui<br>assim que começam.</p>
            <button type="button" class="partidas-find-btn" id="btnPartidasFindTable">
              <span>Encontrar uma mesa</span>
              <svg width="17" height="17" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      `
      : `
        <div class="partidas-outer-card">
          <div class="partidas-history-list" id="partidasHistoryList">
            ${state.matches.map((m, idx) => {
              const badgeClass = m.status === 'vitoria' ? 'win' : (m.status === 'derrota' ? 'loss' : 'live');
              const badgeLabel = m.status === 'vitoria' ? 'VITÓRIA' : (m.status === 'derrota' ? 'DERROTA' : 'EM MESA');
              const prizeText = m.status === 'vitoria'
                ? `+ R$ ${formatBRL(m.netPrize)}`
                : (m.status === 'derrota' ? 'R$ 0,00' : `Pot R$ ${formatBRL(m.netPrize)}`);
              return `
                <div class="partida-record-card">
                  <div class="partida-record-top">
                    <div class="partida-game-info">
                      <svg class="partida-game-svg"><use href="${m.gameIcon}"></use></svg>
                      <div>
                        <strong class="partida-game-name">${m.gameTitle} • ${m.modeShort}</strong>
                        <span class="partida-game-meta">${m.id} • vs ${m.opponent} • ${m.startedAt}</span>
                      </div>
                    </div>
                    <span class="partida-badge ${badgeClass}">${badgeLabel}</span>
                  </div>

                  <div class="partida-stats-grid">
                    <div>
                      <span class="partida-stat-lbl">ENTRADA</span>
                      <strong class="partida-stat-val">R$ ${formatBRL(m.entry)}</strong>
                    </div>
                    <div>
                      <span class="partida-stat-lbl">PLACAR</span>
                      <strong class="partida-stat-val">${m.score}</strong>
                    </div>
                    <div>
                      <span class="partida-stat-lbl">PRÊMIO</span>
                      <strong class="partida-stat-val ${m.status === 'vitoria' ? 'positive' : ''}">${prizeText}</strong>
                    </div>
                  </div>

                  <div class="partida-seed-row">
                    <span class="partida-seed-hash">Semente: ${m.seedHash}</span>
                    <button type="button" class="partida-seed-copy" data-copy-seed="${idx}">Copiar semente</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="margin-top:16px;text-align:center;">
            <button type="button" class="partidas-find-btn" id="btnPartidasFindTable" style="width:100%;justify-content:center;">
              <span>Encontrar nova mesa</span>
              <svg width="17" height="17" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      `;

    viewSecondary.innerHTML = `
      <div class="partidas-page-wrap">
        <div class="partidas-bg-dots" aria-hidden="true"></div>

        <!-- Non-sticky Online Players & Party Row -->
        <div class="logged-in-subbar perfil-subbar-scroll" style="position:relative;z-index:2;">
          <div class="online-players-capsule">
            <div class="online-group-avatar">
              <svg class="online-group-svg" viewBox="0 0 24 24" fill="none">
                <circle cx="9.2" cy="8.5" r="2.7" fill="currentColor" />
                <path d="M4.2 16.5C4.2 14.2 6.3 12.7 9.2 12.7C12.1 12.7 14.2 14.2 14.2 16.5C14.2 17 13.8 17.3 13.3 17.3H5.1C4.6 17.3 4.2 17 4.2 16.5Z" fill="currentColor" />
                <circle cx="15.8" cy="9.4" r="2.1" fill="currentColor" opacity="0.82" />
                <path d="M14.5 13.3C16.9 13.4 18.8 14.6 18.8 16.6C18.8 17 18.5 17.3 18 17.3H15.4" fill="currentColor" opacity="0.82" />
              </svg>
              <span class="online-live-dot"></span>
            </div>
            <div class="online-players-label">
              <strong>2.994</strong> <span>jogadores online</span>
            </div>
          </div>

          <div class="friends-party-capsule">
            <button type="button" class="party-initial-btn" id="partidasGoPerfilBtn" title="Seu perfil">${userInitial}</button>
            <button type="button" class="party-plus-btn" id="partidasPartyInviteBtn" aria-label="Convidar amigo">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
                <line x1="8" y1="3" x2="8" y2="13" />
                <line x1="3" y1="8" x2="13" y2="8" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Back Button + Partidas Heading -->
        <div class="partidas-hero-row">
          <button type="button" class="carteira-back-btn" id="btnPartidasBack" aria-label="Voltar para Perfil">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15.5 10H4.5M4.5 10L9.2 5.3M4.5 10L9.2 14.7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <h1 class="partidas-main-heading">Partidas</h1>
        </div>

        <p class="partidas-hero-sub">Partidas, prêmios e a semente de cada uma.</p>

        ${matchesBodyHtml}
      </div>
      ${footerHtml}
    `;

    document.getElementById('btnPartidasBack')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('partidasGoPerfilBtn')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('partidasPartyInviteBtn')?.addEventListener('click', () => document.getElementById('partyInviteBtn')?.click());
    document.getElementById('btnPartidasFindTable')?.addEventListener('click', () => {
      switchTab('jogar');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('partidasHistoryList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy-seed]');
      if (!btn) return;
      const m = state.matches[Number(btn.dataset.copySeed)];
      if (m) {
        navigator.clipboard?.writeText(m.seedHash).catch(() => {});
        showNaipeToast(`Semente da mesa ${m.id} copiada!`);
      }
    });

    viewSecondary.querySelector('.site-footer')?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-footer-action]');
      if (!target) return;
      e.preventDefault();
      const action = target.dataset.footerAction;
      const mainFooterLink = document.querySelector(`#siteFooter [data-footer-action="${action}"]`);
      mainFooterLink?.click();
    });
    return;
  }

  if (tab === 'perfil-dados') {
    viewSecondary.classList.add('perfil-tab-active');
    const userName = state.user.name || 'Julio';
    const userInitial = userName.trim().charAt(0).toUpperCase() || 'J';
    const userEmail = state.user.email || 'financeiro.autoparts.jaragua@gmail.com';
    const userPhone = state.user.phone || '+55 (47) 99147-7590';
    const nicknameDesc = state.user.nickname
      ? state.user.nickname
      : 'Sem apelido: os outros jogadores veem "Jogador" e o número da cadeira.';
    const footerHtml = document.getElementById('siteFooter')?.outerHTML || '';

    const chevronSvg = `<svg class="perfil-menu-chevron" viewBox="0 0 16 16" fill="none"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

    const phoneBadgeHtml = state.user.phoneConfirmed
      ? `<span class="badge-phone-ok">CONFIRMADO ✓</span>`
      : `
        <button type="button" class="btn-confirmar-badge" id="btnPerfilDadosConfirmPhone">
          <span class="btn-confirmar-dot"></span>
          <span>CONFIRMAR</span>
        </button>
      `;

    viewSecondary.innerHTML = `
      <div class="indique-page-wrap">
        <div class="indique-bg-dots" aria-hidden="true"></div>

        <!-- Non-sticky Online Players & Party Row -->
        <div class="logged-in-subbar perfil-subbar-scroll" style="position:relative;z-index:2;">
          <div class="online-players-capsule">
            <div class="online-group-avatar">
              <svg class="online-group-svg" viewBox="0 0 24 24" fill="none">
                <circle cx="9.2" cy="8.5" r="2.7" fill="currentColor" />
                <path d="M4.2 16.5C4.2 14.2 6.3 12.7 9.2 12.7C12.1 12.7 14.2 14.2 14.2 16.5C14.2 17 13.8 17.3 13.3 17.3H5.1C4.6 17.3 4.2 17 4.2 16.5Z" fill="currentColor" />
                <circle cx="15.8" cy="9.4" r="2.1" fill="currentColor" opacity="0.82" />
                <path d="M14.5 13.3C16.9 13.4 18.8 14.6 18.8 16.6C18.8 17 18.5 17.3 18 17.3H15.4" fill="currentColor" opacity="0.82" />
              </svg>
              <span class="online-live-dot"></span>
            </div>
            <div class="online-players-label">
              <strong>2.994</strong> <span>jogadores online</span>
            </div>
          </div>

          <div class="friends-party-capsule">
            <button type="button" class="party-initial-btn" id="perfilDadosGoPerfilBtn" title="Seu perfil">${userInitial}</button>
            <button type="button" class="party-plus-btn" id="perfilDadosPartyInviteBtn" aria-label="Convidar amigo">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
                <line x1="8" y1="3" x2="8" y2="13" />
                <line x1="3" y1="8" x2="13" y2="8" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Back Button + Perfil Heading -->
        <div class="indique-hero-row">
          <button type="button" class="carteira-back-btn" id="btnPerfilDadosBack" aria-label="Voltar para Perfil">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15.5 10H4.5M4.5 10L9.2 5.3M4.5 10L9.2 14.7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <h1 class="indique-main-heading">Perfil</h1>
        </div>

        <!-- 6-Row Cream Paper Details Card -->
        <div class="perfil-menu-card" style="margin-top:0;position:relative;z-index:2;">
          <!-- 1. Nome -->
          <div class="perfil-dados-row">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8.2" r="3.4" stroke="currentColor" stroke-width="1.8" />
                <path d="M5.5 19C5.5 15.8 8.3 13.8 12 13.8C15.7 13.8 18.5 15.8 18.5 19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Nome</span>
              <span class="perfil-dados-sub">${userName}</span>
            </div>
          </div>

          <!-- 2. Apelido na mesa -->
          <button type="button" class="perfil-dados-row clickable" id="btnEditApelidoMesa">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="6.5" width="16" height="11" rx="2.4" stroke="currentColor" stroke-width="1.8" />
                <line x1="7.5" y1="10.5" x2="12.5" y2="10.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                <line x1="7.5" y1="13.8" x2="15.5" y2="13.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Apelido na mesa</span>
              <span class="perfil-dados-sub">${nicknameDesc}</span>
            </div>
            ${chevronSvg}
          </button>

          <!-- 3. E-mail -->
          <div class="perfil-dados-row">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="6" width="16" height="12" rx="2.2" stroke="currentColor" stroke-width="1.8" />
                <path d="M4.8 7.2L12 12.4L19.2 7.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">E-mail</span>
              <span class="perfil-dados-sub break-email">${userEmail}</span>
            </div>
          </div>

          <!-- 4. Celular -->
          <div class="perfil-dados-row">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="7" y="3.8" width="10" height="16.4" rx="2.2" stroke="currentColor" stroke-width="1.8" />
                <circle cx="12" cy="17.2" r="0.9" fill="currentColor" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Celular</span>
              <span class="perfil-dados-sub">${userPhone}</span>
            </div>
            ${phoneBadgeHtml}
          </div>

          <!-- 5. Cadastro -->
          <div class="perfil-dados-row">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 3.5L5.5 6.2V11.3C5.5 15.5 8.2 19.3 12 20.5C15.8 19.3 18.5 15.5 18.5 11.3V6.2L12 3.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
                <path d="M9.3 12.1L11.2 14L14.8 10.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Cadastro</span>
              <span class="perfil-dados-sub">Cadastro aprovado</span>
            </div>
          </div>

          <!-- 6. Senha -->
          <button type="button" class="perfil-dados-row clickable" id="btnSendPasswordLink">
            <div class="perfil-menu-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="8.5" cy="15.5" r="3.3" stroke="currentColor" stroke-width="1.8" />
                <path d="M10.9 13.1L18.5 5.5M16 8L18 10M18.2 5.8L20 7.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <div class="perfil-menu-texts">
              <span class="perfil-menu-title">Senha</span>
              <span class="perfil-dados-sub">Receber um link por e-mail para criar uma senha</span>
            </div>
            ${chevronSvg}
          </button>
        </div>
      </div>
      ${footerHtml}
    `;

    document.getElementById('btnPerfilDadosBack')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('perfilDadosGoPerfilBtn')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('perfilDadosPartyInviteBtn')?.addEventListener('click', () => document.getElementById('partyInviteBtn')?.click());

    document.getElementById('btnEditApelidoMesa')?.addEventListener('click', () => {
      openModal(`
        <h3 class="modal-title">Apelido na mesa</h3>
        <p class="modal-subtitle" style="margin-top:6px;">Escolha como os outros jogadores verão você sentado nas mesas:</p>
        <div class="form-group">
          <label for="inputTableNickname">Apelido (opcional)</label>
          <input id="inputTableNickname" class="form-input" type="text" placeholder="Ex: JulioDoZap" value="${state.user.nickname || ''}" maxlength="20" />
        </div>
        <button type="button" class="btn-primary-cream" id="btnSaveTableNick">Salvar apelido</button>
      `);
      document.getElementById('btnSaveTableNick')?.addEventListener('click', () => {
        state.user.nickname = document.getElementById('inputTableNickname')?.value.trim() || '';
        if (getPlayerToken()) {
          naipeApi('/api/me', {
            method: 'PATCH',
            body: { nickname: state.user.nickname }
          }).catch(() => {});
        }
        closeModal();
        renderSecondaryTab('perfil-dados');
        showNaipeToast(state.user.nickname ? `Apelido "${state.user.nickname}" salvo!` : 'Apelido removido.');
      });
    });

    document.getElementById('btnPerfilDadosConfirmPhone')?.addEventListener('click', () => {
      openPhoneVerificationModal('perfil-dados');
    });

    document.getElementById('btnSendPasswordLink')?.addEventListener('click', () => {
      showNaipeToast(`Link enviado para ${userEmail}!`);
    });

    viewSecondary.querySelector('.site-footer')?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-footer-action]');
      if (!target) return;
      e.preventDefault();
      const action = target.dataset.footerAction;
      const mainFooterLink = document.querySelector(`#siteFooter [data-footer-action="${action}"]`);
      mainFooterLink?.click();
    });
    return;
  }

  if (tab === 'preferencias') {
    viewSecondary.classList.add('perfil-tab-active');
    const userName = state.user.name || 'Julio';
    const userInitial = userName.trim().charAt(0).toUpperCase() || 'J';
    const soundsOn = Boolean(state.tableSounds);
    const footerHtml = document.getElementById('siteFooter')?.outerHTML || '';

    viewSecondary.innerHTML = `
      <div class="partidas-page-wrap">
        <div class="partidas-bg-dots" aria-hidden="true"></div>

        <!-- Non-sticky Online Players & Party Row -->
        <div class="logged-in-subbar perfil-subbar-scroll" style="position:relative;z-index:2;">
          <div class="online-players-capsule">
            <div class="online-group-avatar">
              <svg class="online-group-svg" viewBox="0 0 24 24" fill="none">
                <circle cx="9.2" cy="8.5" r="2.7" fill="currentColor" />
                <path d="M4.2 16.5C4.2 14.2 6.3 12.7 9.2 12.7C12.1 12.7 14.2 14.2 14.2 16.5C14.2 17 13.8 17.3 13.3 17.3H5.1C4.6 17.3 4.2 17 4.2 16.5Z" fill="currentColor" />
                <circle cx="15.8" cy="9.4" r="2.1" fill="currentColor" opacity="0.82" />
                <path d="M14.5 13.3C16.9 13.4 18.8 14.6 18.8 16.6C18.8 17 18.5 17.3 18 17.3H15.4" fill="currentColor" opacity="0.82" />
              </svg>
              <span class="online-live-dot"></span>
            </div>
            <div class="online-players-label">
              <strong>2.994</strong> <span>jogadores online</span>
            </div>
          </div>

          <div class="friends-party-capsule">
            <button type="button" class="party-initial-btn" id="prefGoPerfilBtn" title="Seu perfil">${userInitial}</button>
            <button type="button" class="party-plus-btn" id="prefPartyInviteBtn" aria-label="Convidar amigo">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
                <line x1="8" y1="3" x2="8" y2="13" />
                <line x1="3" y1="8" x2="13" y2="8" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Back Button + Preferências Heading -->
        <div class="partidas-hero-row">
          <button type="button" class="carteira-back-btn" id="btnPrefBack" aria-label="Voltar para Perfil">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15.5 10H4.5M4.5 10L9.2 5.3M4.5 10L9.2 14.7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <h1 class="partidas-main-heading" style="word-break:break-word;">Preferências</h1>
        </div>

        <p class="partidas-hero-sub">Valem neste aparelho.</p>

        <!-- Double-Inset Cream Card: Sons da mesa -->
        <div class="pref-outer-card">
          <div class="pref-inner-well">
            <div class="pref-texts">
              <strong class="pref-title">Sons da mesa</strong>
              <span class="pref-sub">Efeitos discretos nas jogadas.</span>
            </div>
            <button
              type="button"
              class="naipe-switch ${soundsOn ? 'on' : ''}"
              id="btnToggleTableSounds"
              role="switch"
              aria-checked="${soundsOn}"
              aria-label="Sons da mesa"
            >
              <span class="naipe-switch-thumb"></span>
            </button>
          </div>
        </div>
      </div>
      ${footerHtml}
    `;

    document.getElementById('btnPrefBack')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('prefGoPerfilBtn')?.addEventListener('click', () => switchTab('perfil'));
    document.getElementById('prefPartyInviteBtn')?.addEventListener('click', () => document.getElementById('partyInviteBtn')?.click());

    document.getElementById('btnToggleTableSounds')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      state.tableSounds = !state.tableSounds;
      localStorage.setItem('naipe_table_sounds', String(state.tableSounds));
      btn.classList.toggle('on', state.tableSounds);
      btn.setAttribute('aria-checked', String(state.tableSounds));
    });

    viewSecondary.querySelector('.site-footer')?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-footer-action]');
      if (!target) return;
      e.preventDefault();
      const action = target.dataset.footerAction;
      const mainFooterLink = document.querySelector(`#siteFooter [data-footer-action="${action}"]`);
      mainFooterLink?.click();
    });
  }
}

function switchTab(tab) {
  if (tab === 'arena') {
    state.activeFilter = 'all';
    document.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.filter === 'all');
    });
    tab = 'jogar';
    renderGames();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if ((tab === 'perfil' || tab === 'perfil-dados' || tab === 'preferencias' || tab === 'carteira' || tab === 'recompensas' || tab === 'indique' || tab === 'partidas') && !state.user) {
    openAuthModal('login');
    return;
  }
  state.activeTab = tab;
  document.querySelectorAll('.nav-item').forEach((btn) => {
    const isActive = btn.dataset.tab === tab || ((tab === 'indique' || tab === 'perfil-dados' || tab === 'preferencias') && btn.dataset.tab === 'perfil');
    btn.classList.toggle('active', isActive);
  });

  const categoryFilters = document.getElementById('categoryFilters');
  const loggedInSubBar = document.getElementById('loggedInSubBar');
  viewSecondary.classList.remove('perfil-tab-active', 'carteira-tab-active');

  if (tab === 'jogar') {
    categoryFilters.classList.remove('hidden');
    if (state.user) loggedInSubBar?.classList.remove('hidden');
    viewJogar.classList.remove('hidden');
    viewSecondary.classList.add('hidden');
    updateStickyOffset();
  } else {
    categoryFilters.classList.add('hidden');
    loggedInSubBar?.classList.add('hidden');
    viewJogar.classList.add('hidden');
    viewSecondary.classList.remove('hidden');
    renderSecondaryTab(tab);
    updateStickyOffset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function calcDepositBonusAmount(depositVal) {
  const num = Number(depositVal || 0);
  const minDep = Number(state.publicConfig?.min_deposit || 20);
  const pct = Number(state.publicConfig?.deposit_bonus_pct ?? 200);
  if (num < minDep || pct <= 0) return 0;
  return Number(((num * pct) / 100).toFixed(2));
}

function getPlayableBalance() {
  if (!state.user) return 0;
  return Number(((Number(state.user.balance || 0)) + (Number(state.user.bonus || 0))).toFixed(2));
}

function syncAuthHeader() {
  const authActions = document.getElementById('authActions');
  const walletBar = document.getElementById('userWalletBar');
  const loggedInSubBar = document.getElementById('loggedInSubBar');
  const balanceText = document.getElementById('walletBalanceText');
  const bonusText = document.getElementById('walletBonusText');
  const partyInitialBtn = document.getElementById('partyUserInitialBtn');
  const navPerfilDefaultSvg = document.getElementById('navPerfilDefaultSvg');
  const navPerfilInitial = document.getElementById('navPerfilInitial');
  const navPerfilVerified = document.getElementById('navPerfilVerified');

  if (state.user) {
    const initial = (state.user.name || 'J').trim().charAt(0).toUpperCase() || 'J';
    const bonusAmt = Number(state.user.bonus || 0);
    authActions.classList.add('hidden');
    walletBar.classList.remove('hidden');
    if (state.activeTab === 'jogar') {
      loggedInSubBar?.classList.remove('hidden');
    } else {
      loggedInSubBar?.classList.add('hidden');
    }
    balanceText.textContent = `R$ ${formatBRL(state.user.balance)}`;
    if (bonusText) {
      if (bonusAmt > 0) {
        bonusText.textContent = `BÔNUS R$ ${formatBRL(bonusAmt)}`;
        bonusText.classList.remove('hidden');
      } else {
        bonusText.classList.add('hidden');
      }
    }
    if (partyInitialBtn) partyInitialBtn.textContent = initial;
    navPerfilDefaultSvg?.classList.add('hidden');
    if (navPerfilInitial) {
      navPerfilInitial.textContent = initial;
      navPerfilInitial.classList.remove('hidden');
    }
    navPerfilVerified?.classList.remove('hidden');
  } else {
    authActions.classList.remove('hidden');
    walletBar.classList.add('hidden');
    loggedInSubBar?.classList.add('hidden');
    navPerfilDefaultSvg?.classList.remove('hidden');
    navPerfilInitial?.classList.add('hidden');
    navPerfilVerified?.classList.add('hidden');
  }
  updateStickyOffset();
}

// ==================== FULL-SCREEN AUTH SHEET & MODALS ====================
const modalBackdrop = document.getElementById('modalBackdrop');
const modalBody = document.getElementById('modalBody');
const authSheetOverlay = document.getElementById('authSheetOverlay');
const authSheetContent = document.getElementById('authSheetContent');
const depositDrawerBackdrop = document.getElementById('depositDrawerBackdrop');
const depositDrawerSheet = document.getElementById('depositDrawerSheet');
const withdrawDrawerBackdrop = document.getElementById('withdrawDrawerBackdrop');
const withdrawDrawerSheet = document.getElementById('withdrawDrawerSheet');
const dominoSheetBackdrop = document.getElementById('dominoSheetBackdrop');
const dominoSheetCard = document.getElementById('dominoSheetCard');
const naipeToast = document.getElementById('naipeToast');
const naipeToastText = document.getElementById('naipeToastText');

// Never-repeating Brazilian opponent nickname engine for Dominó (persisted across sessions too!)
const DOMINO_OPPONENT_POOL = [
  'LucasBahia', 'MatheusMG', 'RafaCeara', 'GuiRecife', 'PedroGoias', 'CaioSampa',
  'BrunoParana', 'ThiagoNatal', 'DuduMaceio', 'BielFloripa', 'LeoManaus', 'KauaFortal',
  'ViniSalvador', 'NandoPiaui', 'IgorParaiba', 'FelipeSantos', 'DiegoCampinas', 'RenanOsasco',
  'AndreNiteroi', 'TiagoBetim', 'DaniloJoinv', 'MuriloLondrina', 'OtavioBelem', 'SamuelGyn',
  'ArthurCuiaba', 'RodrigoBauru', 'LeandroABC', 'FabioRibeirao', 'AlexMaringa', 'BrenoCaruaru',
  'YuriPalmas', 'CauaTeresina', 'LuanPetrolina', 'SauloMossoro', 'PietroBlumenau', 'GugaVitoria',
  'TallesUberaba', 'JoaoPelotas', 'NetoJuazeiro', 'BetoCaxias', 'DaviAnapolis', 'HugoCascavel',
  'RuanSJC', 'EnzoBarueri', 'VitorFranca', 'ZecaOlinda', 'CaduMacapa', 'AlanChapeco',
  'KikoTaubate', 'LipeAraraquara', 'MiroPiracicaba', 'RoniJundiai', 'TicoSorocaba', 'EduItajai',
  'FafaCriciuma', 'GutoLages', 'JocaPassoFundo', 'KaduSantaMaria', 'NinoSobral', 'PepeCrato',
  'SandroIlheus', 'TitoItabuna', 'VavaFeira', 'XandeJequie', 'BiraImperatriz', 'DecoSantarem',
  'FredParintins', 'GibaBoaVista', 'HigorRioBranco', 'IagoPortoVelho', 'JairSinop', 'LauroDourados'
];

const usedDominoOpponents = new Set((() => {
  try {
    const raw = localStorage.getItem('naipe_used_domino_opps');
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
})());
// Ensure VtSergipe is permanently excluded
usedDominoOpponents.add('VtSergipe');
usedDominoOpponents.add('VTsergipe');
usedDominoOpponents.add('vtsergipe');

function pickUniqueDominoOpponent() {
  const available = DOMINO_OPPONENT_POOL.filter((name) => !usedDominoOpponents.has(name));
  let chosen = '';
  if (available.length > 0) {
    chosen = available[Math.floor(Math.random() * available.length)];
  } else {
    const prefixes = ['Rafa', 'Lucas', 'Gui', 'Pedro', 'Caio', 'Bruno', 'Leo', 'Vini', 'Dudu', 'Biel', 'Tiago', 'Kaua'];
    const regions = ['SP', 'MG', 'RJ', 'BA', 'PE', 'CE', 'RS', 'PR', 'SC', 'GO', 'DF', 'AM', 'PA', 'RN', 'AL', 'PB'];
    do {
      const p = prefixes[Math.floor(Math.random() * prefixes.length)];
      const r = regions[Math.floor(Math.random() * regions.length)];
      const n = Math.floor(11 + Math.random() * 88);
      chosen = `${p}${r}${n}`;
    } while (usedDominoOpponents.has(chosen));
  }

  usedDominoOpponents.add(chosen);
  try {
    localStorage.setItem('naipe_used_domino_opps', JSON.stringify(Array.from(usedDominoOpponents).slice(-400)));
  } catch (_) {}
  return chosen;
}

let dominoConnectTimer = null;
let dominoWaitInterval = null;
let dominoSheetSessionId = 0;

function closeDominoSheet() {
  dominoSheetSessionId += 1;
  if (dominoConnectTimer) {
    clearTimeout(dominoConnectTimer);
    dominoConnectTimer = null;
  }
  if (dominoWaitInterval) {
    clearInterval(dominoWaitInterval);
    dominoWaitInterval = null;
  }
  dominoSheetBackdrop?.classList.add('hidden');
  if (dominoSheetCard) dominoSheetCard.innerHTML = '';
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
}

function ensureAuthenticatedAndFundedForTable(game, ticket) {
  if (!state.user || !getPlayerToken()) {
    pendingTableContext = { game, ticket };
    closeDominoSheet();
    closeModal();
    openAuthModal('register');
    return false;
  }
  if (getPlayableBalance() < ticket.amount) {
    pendingTableContext = { game, ticket };
    closeDominoSheet();
    closeModal();
    openDepositDrawer();
    showNaipeToast(`Deposite ao menos R$ ${formatBRL(Math.max(20, ticket.amount))} para entrar nesta mesa.`);
    return false;
  }
  return true;
}

function openCardGameMatchmakingSheet(game, ticket) {
  if (!ensureAuthenticatedAndFundedForTable(game, ticket)) return;
  closeModal();
  dominoSheetSessionId += 1;
  const currentSessionId = dominoSheetSessionId;
  if (dominoConnectTimer) { clearTimeout(dominoConnectTimer); dominoConnectTimer = null; }
  if (dominoWaitInterval) { clearInterval(dominoWaitInterval); dominoWaitInterval = null; }

  const isCacheta = game.id === 'cacheta';
  const isArena = game.hasModes && game.activeMode === 'arena';
  const seatsLabel = isCacheta ? '5 lugares' : (isArena ? '4 lugares' : '2 lugares');
  const estimatedWaitStr = isCacheta ? '0:14' : '0:11';
  const bannerSrc = isCacheta ? '/cacheta-banner.png?v=20261226ag' : '/truco-rio-banner.png?v=20261226ag';
  const bannerAlt = isCacheta ? 'Cacheta' : 'Rio de Janeiro';

  const buildVagaBoxHtml = () => `
    <div class="domino-seat-box mm-seat-vaga">
      <div class="mm-vaga-icon">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="7.6" r="3.4" fill="#0B2D82" />
          <path d="M5.8 19.2C6.3 15.9 8.7 14.2 12 14.2C15.3 14.2 17.7 15.9 18.2 19.2H5.8Z" fill="#0B2D82" />
        </svg>
      </div>
      <strong class="domino-seat-name">Vaga</strong>
    </div>
  `;

  const SPADE_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2C8.4 7.8 5 10.3 5 13.8C5 16.4 7 18.2 9.3 18.2C10.5 18.2 11.4 17.7 12 16.9L10.3 21H13.7L12 16.9C12.6 17.7 13.5 18.2 14.7 18.2C17 18.2 19 16.4 19 13.8C19 10.3 15.6 7.8 12 3.2Z"/></svg>`;
  const HEART_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.4C12 20.4 4.5 15.3 4.5 9.9C4.5 7.1 6.6 5 9.2 5C10.7 5 11.9 5.7 12 6.9C12.1 5.7 13.3 5 14.8 5C17.4 5 19.5 7.1 19.5 9.9C19.5 15.3 12 20.4 12 20.4Z"/></svg>`;
  const CLUB_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.2C9.9 4.2 8.3 5.8 8.3 7.8C8.3 8.9 8.8 9.9 9.6 10.5C8.9 10.3 8.3 10.2 7.7 10.2C5.6 10.2 4 11.8 4 13.9C4 16 5.6 17.6 7.7 17.6C9.2 17.6 10.5 16.8 11.1 15.5L9.8 20.8H14.2L12.9 15.5C13.5 16.8 14.8 17.6 16.3 17.6C18.4 17.6 20 16 20 13.9C20 11.8 18.4 10.2 16.3 10.2C15.7 10.2 15.1 10.3 14.4 10.5C15.2 9.9 15.7 8.9 15.7 7.8C15.7 5.8 14.1 4.2 12 4.2Z"/></svg>`;
  const DIAMOND_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12,3.4 19.2,12 12,20.6 4.8,12"/></svg>`;

  const cachetaAnimatedFanHtml = (isComplete = false) => `
    <div class="mm-cacheta-fan-wrap ${isComplete ? 'complete' : 'animating'}" aria-hidden="true">
      <div class="mm-cf-shadow"></div>
      <div class="mm-cf-slot cf-1">
        <div class="mm-cf-inner">
          <div class="mm-cf-face mm-cf-back"><span class="mm-cf-back-spade">${SPADE_SVG}</span></div>
          <div class="mm-cf-face mm-cf-front red"><span class="mm-cf-pip top">${HEART_SVG}</span><span class="mm-cf-center">${HEART_SVG}</span></div>
        </div>
      </div>
      <div class="mm-cf-slot cf-2">
        <div class="mm-cf-inner">
          <div class="mm-cf-face mm-cf-back"><span class="mm-cf-back-spade">${SPADE_SVG}</span></div>
          <div class="mm-cf-face mm-cf-front black"><span class="mm-cf-pip top">${CLUB_SVG}</span><span class="mm-cf-center">${CLUB_SVG}</span></div>
        </div>
      </div>
      <div class="mm-cf-slot cf-3">
        <div class="mm-cf-inner">
          <div class="mm-cf-face mm-cf-back"><span class="mm-cf-back-spade">${SPADE_SVG}</span></div>
          <div class="mm-cf-face mm-cf-front red"><span class="mm-cf-pip top">${DIAMOND_SVG}</span><span class="mm-cf-center">${DIAMOND_SVG}</span><span class="mm-cf-pip bot">${DIAMOND_SVG}</span></div>
        </div>
      </div>
      <div class="mm-cf-slot cf-4">
        <div class="mm-cf-inner">
          <div class="mm-cf-face mm-cf-back"><span class="mm-cf-back-spade">${SPADE_SVG}</span></div>
          <div class="mm-cf-face mm-cf-front black"><span class="mm-cf-pip top">${SPADE_SVG}</span><span class="mm-cf-center">${SPADE_SVG}</span><span class="mm-cf-pip bot">${SPADE_SVG}</span></div>
        </div>
      </div>
    </div>
  `;

  const bannerHeaderHtml = `
    <div class="domino-azulejo-banner cacheta-banner-box">
      <img src="${bannerSrc}" alt="${bannerAlt}" class="domino-azulejo-img" />
      <button type="button" class="domino-sheet-close" id="btnCloseDominoTop" aria-label="Fechar">${CLOSE_X_SVG}</button>
    </div>
  `;

  dominoSheetBackdrop?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';

  let waitSec = 0;
  let deadlineSec = 15 * 60;

  function renderStage2Complete(opponentName) {
    if (currentSessionId !== dominoSheetSessionId) return;
    if (dominoWaitInterval) { clearInterval(dominoWaitInterval); dominoWaitInterval = null; }

    dominoSheetCard.innerHTML = `
      ${bannerHeaderHtml}

      <div class="domino-blue-band">
        <div class="domino-band-top">
          <svg class="domino-sheet-game-icon"><use href="${game.icon}"></use></svg>
          <div>
            <h2 class="domino-sheet-title">${game.title}</h2>
            <p class="domino-sheet-sub">${seatsLabel}</p>
          </div>
        </div>

        <div class="domino-band-bottom">
          <span class="domino-entry-lbl">Entrada</span>
          <strong class="domino-entry-price">R$ ${formatBRL(ticket.amount)}</strong>
          <span class="domino-fee-lbl">Taxa R$ ${ticket.fee} incluída</span>
        </div>
      </div>

      <div class="domino-cream-body mm-complete-body">
        <div class="mm-status-head">
          ${cachetaAnimatedFanHtml(true)}
          <div class="mm-status-right">
            <h3 class="domino-status-title">Mesa completa</h3>
            <p class="domino-status-sub">Conectando ao servidor de jogo...</p>
          </div>
        </div>

        <div class="domino-seats-grid ${isCacheta ? 'seats-5' : ''}">
          <div class="domino-seat-box">
            <img src="/domino-av-you.png?v=20261226z" alt="Você" class="domino-seat-avatar" />
            <strong class="domino-seat-name">Você</strong>
          </div>

          <div class="domino-seat-box seat-joined-pop">
            <img src="/domino-av-opp.png?v=20261226z" alt="${opponentName}" class="domino-seat-avatar" />
            <strong class="domino-seat-name" id="dominoUniqueOpponentName">${opponentName}</strong>
          </div>

          ${isCacheta ? `${buildVagaBoxHtml()}${buildVagaBoxHtml()}${buildVagaBoxHtml()}` : ''}
        </div>

        <div class="domino-sheet-footer">
          <button type="button" class="domino-leave-sheet-btn" id="btnLeaveDominoSheet">Sair da tela</button>
        </div>
      </div>
    `;

    document.getElementById('btnCloseDominoTop')?.addEventListener('click', closeDominoSheet);
    document.getElementById('btnLeaveDominoSheet')?.addEventListener('click', closeDominoSheet);

    dominoConnectTimer = setTimeout(() => {
      if (currentSessionId !== dominoSheetSessionId) return;
      if (dominoSheetBackdrop?.classList.contains('hidden')) return;
      closeDominoSheet();
      launchPlayableTable(game, ticket, opponentName);
    }, 1550);
  }

  dominoSheetCard.innerHTML = `
    ${bannerHeaderHtml}

    <div class="domino-blue-band">
      <div class="domino-band-top">
        <svg class="domino-sheet-game-icon"><use href="${game.icon}"></use></svg>
        <div>
          <h2 class="domino-sheet-title">${game.title}</h2>
          <p class="domino-sheet-sub">${seatsLabel}</p>
        </div>
      </div>

      <div class="domino-band-bottom">
        <span class="domino-entry-lbl">Entrada</span>
        <strong class="domino-entry-price">R$ ${formatBRL(ticket.amount)}</strong>
        <span class="domino-fee-lbl">Taxa R$ ${ticket.fee} incluída</span>
      </div>
    </div>

    <div class="domino-cream-body mm-waiting-body">
      <div class="mm-status-head">
        ${cachetaAnimatedFanHtml(false)}
        <div class="mm-status-right">
          <h3 class="domino-status-title">Aguardando jogadores</h3>
          <p class="domino-status-sub">Falta 1 jogador para começar.</p>

          <div class="mm-timers-capsule">
            <div class="mm-timer-col">
              <span class="mm-timer-lbl">Tempo de espera</span>
              <strong class="mm-timer-val" id="mmElapsedTimer">0:00</strong>
            </div>
            <div class="mm-timer-col">
              <span class="mm-timer-lbl">Tempo estimado</span>
              <strong class="mm-timer-val">${estimatedWaitStr}</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="domino-seats-grid ${isCacheta ? 'seats-5' : ''}">
        <div class="domino-seat-box">
          <img src="/domino-av-you.png?v=20261226z" alt="Você" class="domino-seat-avatar" />
          <strong class="domino-seat-name">Você</strong>
        </div>

        ${isCacheta
          ? `${buildVagaBoxHtml()}${buildVagaBoxHtml()}${buildVagaBoxHtml()}${buildVagaBoxHtml()}`
          : buildVagaBoxHtml()}
      </div>

      <form class="mm-invite-block" id="mmInviteFriendForm">
        <h4 class="mm-invite-title">Chamar alguém para esta mesa</h4>
        <p class="mm-invite-sub">Entra como adversário.</p>
        <label class="mm-invite-label" for="mmInviteNickInput">APELIDO</label>
        <input id="mmInviteNickInput" class="mm-invite-input" type="text" placeholder="Apelido do seu amigo" autocomplete="off" />
        <button type="submit" class="mm-invite-btn">Convidar</button>
      </form>

      <div class="mm-deadline-footer">
        <div>
          <span class="mm-deadline-lbl">Prazo para começar</span>
          <strong class="mm-deadline-val" id="mmDeadlineTimer">15:00</strong>
        </div>
        <button type="button" class="domino-leave-sheet-btn" id="btnLeaveDominoSheet">Sair da mesa</button>
      </div>
    </div>
  `;

  document.getElementById('btnCloseDominoTop')?.addEventListener('click', closeDominoSheet);
  document.getElementById('btnLeaveDominoSheet')?.addEventListener('click', closeDominoSheet);

  document.getElementById('mmInviteFriendForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const typedFriend = document.getElementById('mmInviteNickInput')?.value.trim();
    if (dominoConnectTimer) clearTimeout(dominoConnectTimer);
    renderStage2Complete(typedFriend || pickUniqueDominoOpponent());
  });

  dominoWaitInterval = setInterval(() => {
    if (currentSessionId !== dominoSheetSessionId) {
      clearInterval(dominoWaitInterval);
      return;
    }
    waitSec += 1;
    deadlineSec = Math.max(0, deadlineSec - 1);
    const elWait = document.getElementById('mmElapsedTimer');
    const elDead = document.getElementById('mmDeadlineTimer');
    if (elWait) {
      const wm = Math.floor(waitSec / 60);
      const ws = String(waitSec % 60).padStart(2, '0');
      elWait.textContent = `${wm}:${ws}`;
    }
    if (elDead) {
      const dm = String(Math.floor(deadlineSec / 60)).padStart(2, '0');
      const ds = String(deadlineSec % 60).padStart(2, '0');
      elDead.textContent = `${dm}:${ds}`;
    }
  }, 1000);

  // Match found after ~6.2s for Cacheta (full 3D card-fan cycle) or ~3.6s for Truco -> Stage 2 ("Mesa completa")
  dominoConnectTimer = setTimeout(() => {
    if (currentSessionId !== dominoSheetSessionId) return;
    renderStage2Complete(pickUniqueDominoOpponent());
  }, isCacheta ? 6400 : 3600);
}

function openDominoMatchmakingSheet(game, ticket) {
  if (!ensureAuthenticatedAndFundedForTable(game, ticket)) return;
  closeModal();
  dominoSheetSessionId += 1;
  const currentSessionId = dominoSheetSessionId;
  if (dominoConnectTimer) {
    clearTimeout(dominoConnectTimer);
    dominoConnectTimer = null;
  }

  const uniqueOpponent = pickUniqueDominoOpponent();
  dominoSheetBackdrop?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  dominoSheetCard.innerHTML = `
    <div class="domino-azulejo-banner">
      <img src="/domino-azulejo.png" alt="Dominó" class="domino-azulejo-img" />
      <button type="button" class="domino-sheet-close" id="btnCloseDominoTop" aria-label="Fechar">${CLOSE_X_SVG}</button>
    </div>

    <div class="domino-blue-band">
      <div class="domino-band-top">
        <svg class="domino-sheet-game-icon"><use href="#icon-domino"></use></svg>
        <div>
          <h2 class="domino-sheet-title">Dominó</h2>
          <p class="domino-sheet-sub">Clássico · 2 lugares</p>
        </div>
      </div>

      <div class="domino-band-bottom">
        <span class="domino-entry-lbl">Entrada</span>
        <strong class="domino-entry-price">R$ ${formatBRL(ticket.amount)}</strong>
        <span class="domino-fee-lbl">Taxa R$ ${ticket.fee} incluída</span>
      </div>
    </div>

    <div class="domino-cream-body">
      <div class="domino-status-block">
        <h3 class="domino-status-title">Mesa completa</h3>
        <p class="domino-status-sub">Conectando ao servidor de jogo...</p>
      </div>

      <div class="domino-seats-grid">
        <div class="domino-seat-box">
          <img src="/domino-av-you.png?v=20261226z" alt="Você" class="domino-seat-avatar" />
          <strong class="domino-seat-name">Você</strong>
        </div>

        <div class="domino-seat-box">
          <img src="/domino-av-opp.png?v=20261226z" alt="${uniqueOpponent}" class="domino-seat-avatar" />
          <strong class="domino-seat-name" id="dominoUniqueOpponentName">${uniqueOpponent}</strong>
        </div>
      </div>

      <div class="domino-sheet-footer">
        <button type="button" class="domino-leave-sheet-btn" id="btnLeaveDominoSheet">Sair da tela</button>
      </div>
    </div>
  `;

  document.getElementById('btnCloseDominoTop')?.addEventListener('click', closeDominoSheet);
  document.getElementById('btnLeaveDominoSheet')?.addEventListener('click', closeDominoSheet);

  // If the user is logged in and has enough playable funds (real + bonus) for this Dominó table, connect into the playable Dominó game!
  if (state.user && getPlayableBalance() >= ticket.amount) {
    dominoConnectTimer = setTimeout(() => {
      if (currentSessionId !== dominoSheetSessionId) return;
      if (dominoSheetBackdrop?.classList.contains('hidden')) return;
      closeDominoSheet();
      launchPlayableTable(game, ticket, uniqueOpponent);
    }, 2600);
  } else if (state.user && getPlayableBalance() < ticket.amount) {
    dominoConnectTimer = setTimeout(() => {
      if (currentSessionId !== dominoSheetSessionId) return;
      if (dominoSheetBackdrop?.classList.contains('hidden')) return;
      closeDominoSheet();
      pendingTableContext = { game, ticket };
      openDepositDrawer();
      showNaipeToast(`Deposite ao menos R$ ${formatBRL(Math.max(20, ticket.amount))} para jogar Dominó.`);
    }, 3200);
  }
}

let pendingTableContext = null; // Stores { game, ticket } if user clicked a table while logged out
let registerDraft = { name: '', email: '', password: '', phone: '' };
let toastTimer = null;

function showNaipeToast(message, durationMs = 3600) {
  if (!naipeToast || !naipeToastText) return;
  if (toastTimer) clearTimeout(toastTimer);
  naipeToastText.textContent = message;
  naipeToast.classList.remove('hidden', 'fading-out');

  toastTimer = setTimeout(() => {
    naipeToast.classList.add('fading-out');
    setTimeout(() => {
      naipeToast.classList.add('hidden');
      naipeToast.classList.remove('fading-out');
    }, 320);
  }, durationMs);
}

function generatePixQrSvg(payload) {
  const N = 29; // Standard Version-3 QR Matrix (29x29)
  const grid = Array.from({ length: N }, () => Array(N).fill(null));

  function setFinder(ox, oy) {
    for (let dy = -1; dy <= 7; dy++) {
      for (let dx = -1; dx <= 7; dx++) {
        const x = ox + dx;
        const y = oy + dy;
        if (x < 0 || x >= N || y < 0 || y >= N) continue;
        if (dx === -1 || dx === 7 || dy === -1 || dy === 7) {
          grid[y][x] = 0; // Quiet separator
        } else if (dx === 0 || dx === 6 || dy === 0 || dy === 6) {
          grid[y][x] = 1; // Outer 7x7 ring
        } else if (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4) {
          grid[y][x] = 1; // Inner 3x3 eye
        } else {
          grid[y][x] = 0;
        }
      }
    }
  }

  function setAlignment(cx, cy) {
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        grid[cy + dy][cx + dx] = (dist === 2 || dist === 0) ? 1 : 0;
      }
    }
  }

  setFinder(0, 0);
  setFinder(N - 7, 0);
  setFinder(0, N - 7);
  setAlignment(20, 20);

  // Timing stripes
  for (let i = 8; i < N - 8; i++) {
    grid[6][i] = i % 2 === 0 ? 1 : 0;
    grid[i][6] = i % 2 === 0 ? 1 : 0;
  }

  // Reserve small 5x5 center badge area
  for (let y = 12; y <= 16; y++) {
    for (let x = 12; x <= 16; x++) {
      grid[y][x] = 0;
    }
  }

  // Deterministic hash-seeded data modules from payload
  let seed = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    seed ^= payload.charCodeAt(i);
    seed = Math.imul(seed, 16777619) >>> 0;
  }

  let rects = '';
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if (grid[y][x] === null) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        grid[y][x] = ((seed >>> 15) & 1) === 1 ? 1 : 0;
      }
      if (grid[y][x] === 1) {
        rects += `<rect x="${x}" y="${y}" width="1" height="1" rx="0.16" fill="#081C4E" />`;
      }
    }
  }

  return `
    <svg class="pix-qr-svg" viewBox="-1 -1 31 31" xmlns="http://www.w3.org/2000/svg" aria-label="QR Code PIX">
      <rect x="-1" y="-1" width="31" height="31" fill="#FFFDF8" />
      ${rects}
      <!-- Center Naipe Green Poker Chip Emblem -->
      <circle cx="14.5" cy="14.5" r="2.8" fill="#128F50" stroke="#FFFDF8" stroke-width="0.6" />
      <circle cx="14.5" cy="14.5" r="2.1" fill="none" stroke="#F3E4C6" stroke-width="0.35" stroke-dasharray="0.9 0.7" />
      <text x="14.5" y="15.45" text-anchor="middle" fill="#F6E8CC" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="2.7">N</text>
    </svg>
  `;
}

function clearPixDepositPolling() {
  if (window.__pixCountdownTimer) {
    clearInterval(window.__pixCountdownTimer);
    window.__pixCountdownTimer = null;
  }
  if (window.__pixPollTimer) {
    clearInterval(window.__pixPollTimer);
    window.__pixPollTimer = null;
  }
  if (window.__pixVisibilityHandler) {
    document.removeEventListener('visibilitychange', window.__pixVisibilityHandler);
    window.__pixVisibilityHandler = null;
  }
}

function closeDepositDrawer() {
  clearPixDepositPolling();
  depositDrawerBackdrop?.classList.add('hidden');
  if (depositDrawerSheet) depositDrawerSheet.innerHTML = '';
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
}

function closeWithdrawDrawer() {
  withdrawDrawerBackdrop?.classList.add('hidden');
  if (withdrawDrawerSheet) withdrawDrawerSheet.innerHTML = '';
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
}

function openWithdrawDrawer() {
  if (!state.user) {
    openAuthModal('login');
    return;
  }
  closeModal();
  closeDepositDrawer();
  withdrawDrawerBackdrop?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';

  const ROLLOVER_TARGET = Number(state.publicConfig?.rollover_target ?? 10.0);
  const MIN_WITHDRAW = Number(state.publicConfig?.min_withdraw || 20.0);
  const movedRaw = typeof state.user.wageredSinceWithdraw === 'number' ? state.user.wageredSinceWithdraw : 0;
  const movedClamped = Math.min(ROLLOVER_TARGET, movedRaw);
  const remWager = Math.max(0, Number((ROLLOVER_TARGET - movedClamped).toFixed(2)));
  const rolloverMet = remWager <= 0;
  const rolloverPct = Math.min(100, Math.max(0, (movedClamped / ROLLOVER_TARGET) * 100));

  const sacavel = Number((state.user.balance || 0).toFixed(2));
  const sacavelStr = formatBRL(sacavel);
  const maskedCpf = state.user.cpfMasked || '***.209.144-**';
  const userPhone = state.user.phone || '+55 (47) 99147-7590';

  const rolloverCardHtml = !rolloverMet
    ? `
      <div class="withdraw-rollover-card" id="withdrawRolloverCard">
        <div class="withdraw-rollover-top">
          <div class="withdraw-chip-circle" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="8.2" stroke="#10214B" stroke-width="1.9" stroke-dasharray="3.2 2.3" />
              <text x="12" y="15.3" text-anchor="middle" fill="#10214B" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="10.5">N</text>
            </svg>
          </div>

          <div class="withdraw-rollover-copy">
            <h3 class="withdraw-rollover-title">Falta movimentar R$ ${formatBRL(remWager)} para liberar o saque.</h3>
            <p class="withdraw-rollover-desc">Contam as entradas em mesas e na Arena pagas com saldo pago, desde o seu último saque. Bônus não conta.</p>

            <div class="withdraw-rollover-track">
              <div class="withdraw-rollover-fill" style="width:${rolloverPct.toFixed(1)}%;"></div>
            </div>
            <span class="withdraw-rollover-caption">R$ ${formatBRL(movedClamped)} de R$ ${formatBRL(ROLLOVER_TARGET)} movimentados</span>
          </div>
        </div>

        <button type="button" class="withdraw-play-now-btn" id="btnWithdrawPlayNow">Jogar agora</button>
      </div>
    `
    : `
      <div class="withdraw-unlocked-banner">
        Movimentação concluída (R$ ${formatBRL(ROLLOVER_TARGET)} de R$ ${formatBRL(ROLLOVER_TARGET)}) · Saque PIX liberado!
      </div>
    `;

  withdrawDrawerSheet.innerHTML = `
    <div class="withdraw-banner-wrap">
      <img src="/withdraw-banner.png" alt="Carteira PIX — Quanto você quer sacar?" class="withdraw-banner-img" />
      <button type="button" class="withdraw-close-hitbtn" id="btnCloseWithdraw" aria-label="Fechar"></button>
    </div>

    <div class="withdraw-body">
      ${rolloverCardHtml}

      <form id="withdrawPixForm">
        <label class="withdraw-field-label" for="withdrawAmountInput">VALOR DO SAQUE</label>
        <div class="withdraw-amount-box">
          <span class="withdraw-currency-prefix">R$</span>
          <input id="withdrawAmountInput" class="withdraw-amount-input" type="text" inputmode="decimal" placeholder="0,00" autocomplete="off" />
        </div>
        <p class="withdraw-sacavel-hint" id="withdrawSacavelHint">Sacável R$ ${sacavelStr} · mínimo R$ 20,00 · máximo R$ ${sacavelStr}.</p>

        <label class="withdraw-field-label">CHAVE PIX (A SUA, DO CADASTRO)</label>
        <div class="withdraw-pixkey-wrap">
          <button type="button" class="withdraw-pixkey-btn" id="btnWithdrawPixKeyToggle" aria-haspopup="listbox" aria-expanded="false">
            <span id="withdrawSelectedKeyText">CPF · ${maskedCpf}</span>
            <svg class="withdraw-select-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3.5 6L8 10.5L12.5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <div class="withdraw-pixkey-menu hidden" id="withdrawPixKeyMenu" role="listbox">
            <button type="button" class="withdraw-pixkey-opt active" data-pixkey-val="CPF · ${maskedCpf}">CPF · ${maskedCpf}</button>
            <button type="button" class="withdraw-pixkey-opt" data-pixkey-val="Celular · ${userPhone}">Celular · ${userPhone}</button>
          </div>
        </div>

        <button type="submit" class="withdraw-submit-btn locked" id="btnSubmitWithdraw">Pedir saque</button>
      </form>
    </div>
  `;

  let typedAmount = 0;
  let chosenPixKey = `CPF · ${maskedCpf}`;
  const wInput = document.getElementById('withdrawAmountInput');
  const wSubmit = document.getElementById('btnSubmitWithdraw');
  const wHint = document.getElementById('withdrawSacavelHint');
  const keyToggleBtn = document.getElementById('btnWithdrawPixKeyToggle');
  const keyMenu = document.getElementById('withdrawPixKeyMenu');
  const keyTextEl = document.getElementById('withdrawSelectedKeyText');

  keyToggleBtn?.addEventListener('click', () => {
    const isHidden = keyMenu?.classList.toggle('hidden');
    keyToggleBtn.setAttribute('aria-expanded', String(!isHidden));
  });

  keyMenu?.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-pixkey-val]');
    if (!opt) return;
    chosenPixKey = opt.dataset.pixkeyVal;
    if (keyTextEl) keyTextEl.textContent = chosenPixKey;
    keyMenu.querySelectorAll('.withdraw-pixkey-opt').forEach((b) => b.classList.toggle('active', b === opt));
    keyMenu.classList.add('hidden');
    keyToggleBtn?.setAttribute('aria-expanded', 'false');
  });

  function syncWithdrawBtnState() {
    const valid = rolloverMet && typedAmount >= MIN_WITHDRAW && typedAmount <= sacavel;
    wSubmit?.classList.toggle('ready', valid);
    wSubmit?.classList.toggle('locked', !valid);
  }

  wInput?.addEventListener('input', () => {
    const digits = wInput.value.replace(/\D/g, '');
    if (!digits) {
      typedAmount = 0;
      wInput.value = '';
      syncWithdrawBtnState();
      return;
    }
    typedAmount = Number(digits) / 100;
    wInput.value = formatBRL(typedAmount);
    if (wHint) {
      wHint.style.color = '#555B66';
      wHint.textContent = `Sacável R$ ${sacavelStr} · mínimo R$ 20,00 · máximo R$ ${sacavelStr}.`;
    }
    syncWithdrawBtnState();
  });

  document.getElementById('btnCloseWithdraw')?.addEventListener('click', closeWithdrawDrawer);

  document.getElementById('btnWithdrawPlayNow')?.addEventListener('click', () => {
    closeWithdrawDrawer();
    state.activeFilter = 'all';
    document.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.filter === 'all');
    });
    switchTab('jogar');
    renderGames();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('withdrawPixForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!rolloverMet) {
      showNaipeToast(`Falta movimentar R$ ${formatBRL(remWager)} nas mesas para liberar o saque.`);
      return;
    }
    if (typedAmount < MIN_WITHDRAW) {
      if (wHint) {
        wHint.style.color = '#B92B27';
        wHint.textContent = `Valor mínimo para saque: R$ ${formatBRL(MIN_WITHDRAW)} (Sacável: R$ ${sacavelStr}).`;
      }
      wInput?.focus();
      return;
    }
    if (typedAmount > sacavel) {
      if (wHint) {
        wHint.style.color = '#B92B27';
        wHint.textContent = `Valor excede seu saldo sacável disponível (R$ ${sacavelStr}).`;
      }
      wInput?.focus();
      return;
    }

    const chosenKey = chosenPixKey;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    if (getPlayerToken()) {
      try {
        if (wSubmit) wSubmit.disabled = true;
        const apiRes = await naipeApi('/api/withdrawals', {
          method: 'POST',
          body: { amount: typedAmount, pixKey: chosenKey }
        });
        if (apiRes?.user) applyServerUserPayload({ user: apiRes.user });
        else {
          state.user.balance = Math.max(0, Number((state.user.balance - typedAmount).toFixed(2)));
          state.user.wageredSinceWithdraw = 0;
        }
      } catch (err) {
        if (wSubmit) wSubmit.disabled = false;
        showNaipeToast(err.message || 'Não foi possível solicitar o saque.');
        return;
      }
    } else {
      state.user.balance = Math.max(0, Number((state.user.balance - typedAmount).toFixed(2)));
      state.user.wageredSinceWithdraw = 0;
    }

    state.withdrawals.unshift({
      amount: typedAmount,
      keyLabel: chosenKey,
      dateStr: `Hoje, ${hh}:${mm}`,
      status: 'Aguardando PIX'
    });
    state.transactions.unshift({ label: `Saque PIX (${chosenKey.split(' · ')[0]})`, amount: -typedAmount });
    syncAuthHeader();
    if (state.activeTab === 'perfil' || state.activeTab === 'carteira') {
      renderSecondaryTab(state.activeTab);
    }
    closeWithdrawDrawer();
    showNaipeToast(`Pedido de saque PIX de R$ ${formatBRL(typedAmount)} enviado!`);
  });
}

function closePromoBonusModal() {
  const backdrop = document.getElementById('promoBonusBackdrop');
  const card = document.getElementById('promoBonusCard');
  backdrop?.classList.add('hidden');
  if (card) card.innerHTML = '';
}

function openDepositBonusPromoModal() {
  const backdrop = document.getElementById('promoBonusBackdrop');
  const card = document.getElementById('promoBonusCard');
  if (!backdrop || !card || !state.user) return;

  const pct = Number(state.publicConfig?.deposit_bonus_pct ?? 200);
  if (pct <= 0) {
    openDepositDrawer();
    return;
  }

  const bonus20 = calcDepositBonusAmount(20) || 40;
  const bonus50 = calcDepositBonusAmount(50) || 100;
  let chosenAmount = 50;

  card.innerHTML = `
    <div class="promo-bonus-hero">
      <button type="button" class="promo-bonus-close" id="btnClosePromoBonus" aria-label="Fechar">${CLOSE_X_SVG}</button>
      <span class="promo-bonus-eyebrow">🎁 OFERTA DE BOAS-VINDAS • PIX</span>
      <h2 class="promo-bonus-title">Deposite e ganhe o dobro de bônus!</h2>
      <p class="promo-bonus-sub">Escolha seu valor abaixo. Seu bônus entra na hora acima do seu saldo!</p>
      <img src="/stamp-campeao.png" alt="Bônus Naipe" class="promo-bonus-stamp" />
    </div>

    <div class="promo-bonus-body">
      <div class="promo-tiers-grid">
        <button type="button" class="promo-tier-card" data-promo-tier="20">
          <span class="promo-tier-ribbon">BÔNUS NA HORA</span>
          <span class="promo-tier-dep-lbl">DEPOSITE</span>
          <strong class="promo-tier-dep-val">R$ 20</strong>
          <div class="promo-tier-win-pill">
            <span class="promo-tier-win-small">GANHA</span>
            <strong class="promo-tier-win-big">R$ ${Math.round(bonus20)}</strong>
          </div>
        </button>

        <button type="button" class="promo-tier-card featured selected" data-promo-tier="50">
          <span class="promo-tier-ribbon">🔥 MAIS ESCOLHIDO</span>
          <span class="promo-tier-dep-lbl">DEPOSITA</span>
          <strong class="promo-tier-dep-val">R$ 50</strong>
          <div class="promo-tier-win-pill">
            <span class="promo-tier-win-small">GANHA</span>
            <strong class="promo-tier-win-big">R$ ${Math.round(bonus50)}</strong>
          </div>
        </button>
      </div>

      <div class="promo-bonus-note">
        ✨ Reconhecimento automático: qualquer recarga a partir de <strong>R$ 20,00</strong> libera seu <strong>Bônus</strong> automaticamente no topo da conta!
      </div>

      <button type="button" class="promo-bonus-cta" id="btnAcceptPromoBonus">
        Depositar R$ 50,00 e Ganhar R$ ${Math.round(bonus50)} →
      </button>
      <button type="button" class="promo-bonus-skip" id="btnSkipPromoBonus">Ver as mesas primeiro</button>
    </div>
  `;

  backdrop.classList.remove('hidden');

  const tierCards = card.querySelectorAll('[data-promo-tier]');
  const ctaBtn = document.getElementById('btnAcceptPromoBonus');

  tierCards.forEach((btn) => {
    btn.addEventListener('click', () => {
      chosenAmount = Number(btn.dataset.promoTier);
      const winVal = Math.round(calcDepositBonusAmount(chosenAmount));
      tierCards.forEach((b) => b.classList.toggle('selected', b === btn));
      if (ctaBtn) {
        ctaBtn.textContent = `Depositar R$ ${formatBRL(chosenAmount)} e Ganhar R$ ${winVal} →`;
      }
    });
  });

  ctaBtn?.addEventListener('click', () => {
    const targetAmt = chosenAmount;
    closePromoBonusModal();
    openDepositDrawer(targetAmt);
  });

  document.getElementById('btnClosePromoBonus')?.addEventListener('click', closePromoBonusModal);
  document.getElementById('btnSkipPromoBonus')?.addEventListener('click', closePromoBonusModal);
  backdrop.onclick = (ev) => {
    if (ev.target === backdrop) closePromoBonusModal();
  };
}

function openDepositDrawer(initialAmount = 0) {
  if (!state.user) {
    openAuthModal('login');
    return;
  }
  closeModal();
  closePromoBonusModal();
  depositDrawerBackdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  const prefillAmount = typeof initialAmount === 'number' && Number.isFinite(initialAmount) && initialAmount > 0
    ? Number(initialAmount)
    : 0;

  const currentBal = formatBRL(state.user.balance || 0);
  const currentBonus = formatBRL(state.user.bonus || 0);
  const bonusPct = Number(state.publicConfig?.deposit_bonus_pct ?? 200);
  const b20 = Math.round(calcDepositBonusAmount(20));
  const b50 = Math.round(calcDepositBonusAmount(50));
  const b100 = Math.round(calcDepositBonusAmount(100));
  const b200 = Math.round(calcDepositBonusAmount(200));

  depositDrawerSheet.innerHTML = `
    <div class="deposit-banner">
      <button type="button" class="deposit-close-btn" id="btnCloseDeposit" aria-label="Fechar">${CLOSE_X_SVG}</button>
      <span class="deposit-eyebrow">CARTEIRA &nbsp;•&nbsp; PIX</span>
      <h2 class="deposit-banner-title">Quanto você<br>quer depositar?</h2>
      <img src="/stamp-campeao.png" alt="Campeão Uma Ficha" class="deposit-stamp-img" />
    </div>

    <div class="deposit-body">
      <div class="deposit-balances-row">
        <div>
          <div class="deposit-bal-label">
            <svg class="deposit-bal-icon" viewBox="0 0 20 20" fill="none">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M2 5.2C2 4.1 2.9 3.2 4 3.2H13.2C14.3 3.2 15.2 4.1 15.2 5.2V8.8C13.1 9.1 11.5 10.9 11.5 13.1C11.5 13.5 11.56 13.86 11.66 14.2H4C2.9 14.2 2 13.3 2 12.2V5.2ZM5.2 6.8C4.65 6.8 4.2 7.25 4.2 7.8C4.2 8.35 4.65 8.8 5.2 8.8H7.2C7.75 8.8 8.2 8.35 8.2 7.8C8.2 7.25 7.75 6.8 7.2 6.8H5.2Z" fill="currentColor" />
              <circle cx="15.3" cy="13.5" r="3.2" fill="currentColor" />
            </svg>
            <span>Seu saldo</span>
          </div>
          <div class="deposit-bal-amount" id="depositCurrentBal">R$ ${currentBal}</div>
        </div>

        <div>
          <div class="deposit-bal-label">
            <svg class="deposit-bal-icon" viewBox="0 0 20 20" fill="none">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M2.2 5.8C2.2 4.8 3 4 4 4H16C17 4 17.8 4.8 17.8 5.8V8.1C16.7 8.4 15.9 9.15 15.9 10C15.9 10.85 16.7 11.6 17.8 11.9V14.2C17.8 15.2 17 16 16 16H4C3 16 2.2 15.2 2.2 14.2V11.9C3.3 11.6 4.1 10.85 4.1 10C4.1 9.15 3.3 8.4 2.2 8.1V5.8ZM10 6.8C8.7 8.6 7.8 9.4 7.8 10.5C7.8 11.3 8.4 11.8 9.1 11.8C9.5 11.8 9.8 11.6 10 11.3C10.2 11.6 10.5 11.8 10.9 11.8C11.6 11.8 12.2 11.3 12.2 10.5C12.2 9.4 11.3 8.6 10 6.8Z" fill="currentColor" />
            </svg>
            <span>Saldo bônus</span>
          </div>
          <div class="deposit-bal-amount" id="depositCurrentBonus" style="${Number(state.user.bonus || 0) > 0 ? 'color:#0E8F4F;' : ''}">R$ ${currentBonus}</div>
        </div>
      </div>

      ${bonusPct > 0 ? `
        <div class="deposit-live-bonus-banner" id="depositLiveBonusBanner">
          <span id="depositLiveBonusText">🎁 Deposite R$ 20 ganha R$ ${b20} • Deposita R$ 50 ganha R$ ${b50}</span>
          <span class="deposit-live-bonus-tag" id="depositLiveBonusTag">BÔNUS ATIVO</span>
        </div>
      ` : `
        <div class="deposit-journey-card">
          <div class="deposit-journey-icon-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 7.5C4 6.12 5.12 5 6.5 5H17.5C18.88 5 20 6.12 20 7.5V17.5C20 18.88 18.88 20 17.5 20H6.5C5.12 20 4 18.88 4 17.5V7.5Z" fill="currentColor" />
              <rect x="14" y="10.5" width="6" height="4" rx="1.2" fill="#0F3999" />
              <circle cx="16.2" cy="12.5" r="1" fill="currentColor" />
              <path d="M6.5 5L15.5 2.8L16.5 5H6.5Z" fill="currentColor" opacity="0.75" />
            </svg>
          </div>
          <p class="deposit-journey-text">deposite e jogue para liberar sua jornada e ganhar bônus</p>
        </div>
      `}

      <form id="depositPixForm">
        <label class="deposit-amount-label" for="depositAmountInput">VALOR DO DEPÓSITO</label>
        <div class="deposit-amount-box">
          <span class="deposit-currency-prefix">R$</span>
          <input id="depositAmountInput" class="deposit-amount-input" type="text" inputmode="decimal" placeholder="0,00" autocomplete="off" />
        </div>
        <p class="deposit-min-hint" id="depositMinHint">Mínimo R$ 20,00.</p>

        <div class="deposit-presets-grid">
          <button type="button" class="deposit-preset-btn ${bonusPct > 0 ? 'has-bonus' : ''}" data-preset="20">
            ${bonusPct > 0 ? `<span class="preset-bonus-top-chip">GANHA R$ ${b20}</span>` : ''}
            <span>R$ 20,00</span>
          </button>
          <button type="button" class="deposit-preset-btn ${bonusPct > 0 ? 'has-bonus' : ''}" data-preset="50">
            ${bonusPct > 0 ? `<span class="preset-bonus-top-chip">GANHA R$ ${b50}</span>` : ''}
            <span>R$ 50,00</span>
          </button>
          <button type="button" class="deposit-preset-btn ${bonusPct > 0 ? 'has-bonus' : ''}" data-preset="100">
            ${bonusPct > 0 ? `<span class="preset-bonus-top-chip">GANHA R$ ${b100}</span>` : ''}
            <span>R$ 100,00</span>
          </button>
          <button type="button" class="deposit-preset-btn ${bonusPct > 0 ? 'has-bonus' : ''}" data-preset="200">
            ${bonusPct > 0 ? `<span class="preset-bonus-top-chip">GANHA R$ ${b200}</span>` : ''}
            <span>R$ 200,00</span>
          </button>
        </div>

        <button type="submit" class="deposit-submit-pix" id="btnGenerateDepositPix">Gerar PIX</button>
      </form>
    </div>
  `;

  const amountInput = document.getElementById('depositAmountInput');
  const minHint = document.getElementById('depositMinHint');
  const presetBtns = depositDrawerSheet.querySelectorAll('.deposit-preset-btn');
  const liveBonusBanner = document.getElementById('depositLiveBonusBanner');
  const liveBonusText = document.getElementById('depositLiveBonusText');
  const liveBonusTag = document.getElementById('depositLiveBonusTag');
  const submitGenBtn = document.getElementById('btnGenerateDepositPix');
  let selectedNumeric = 0;

  function syncRecognizedBonusUi(val) {
    const recBonus = calcDepositBonusAmount(val);
    if (!liveBonusBanner || !liveBonusText || !liveBonusTag) return;
    if (recBonus > 0) {
      liveBonusBanner.classList.add('recognized');
      liveBonusText.innerHTML = `🎁 Depositando <strong>R$ ${formatBRL(val)}</strong> você ganha:`;
      liveBonusTag.textContent = `+R$ ${formatBRL(recBonus)} BÔNUS`;
      if (submitGenBtn) {
        submitGenBtn.textContent = `Gerar PIX + Ganhar R$ ${formatBRL(recBonus)} Bônus`;
      }
    } else {
      liveBonusBanner.classList.remove('recognized');
      liveBonusText.textContent = `🎁 Deposite R$ 20 ganha R$ ${b20} • Deposita R$ 50 ganha R$ ${b50}`;
      liveBonusTag.textContent = 'BÔNUS ATIVO';
      if (submitGenBtn) {
        submitGenBtn.textContent = 'Gerar PIX';
      }
    }
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedNumeric = Number(btn.dataset.preset);
      amountInput.value = formatBRL(selectedNumeric);
      presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
      minHint.style.color = '#565B65';
      minHint.textContent = 'Mínimo R$ 20,00.';
      syncRecognizedBonusUi(selectedNumeric);
    });
  });

  amountInput?.addEventListener('input', () => {
    const digits = amountInput.value.replace(/\D/g, '');
    if (!digits) {
      selectedNumeric = 0;
      amountInput.value = '';
      presetBtns.forEach((b) => b.classList.remove('active'));
      syncRecognizedBonusUi(0);
      return;
    }
    selectedNumeric = Number(digits) / 100;
    amountInput.value = formatBRL(selectedNumeric);
    presetBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.preset) === selectedNumeric));
    syncRecognizedBonusUi(selectedNumeric);
  });

  if (prefillAmount > 0 && amountInput) {
    selectedNumeric = prefillAmount;
    amountInput.value = formatBRL(prefillAmount);
    presetBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.preset) === prefillAmount));
    syncRecognizedBonusUi(prefillAmount);
  }

  document.getElementById('btnCloseDeposit')?.addEventListener('click', closeDepositDrawer);

  document.getElementById('depositPixForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const minDep = Number(state.publicConfig?.min_deposit || 20);
    if (selectedNumeric < minDep) {
      minHint.style.color = '#B92B27';
      minHint.textContent = `Informe um valor mínimo de R$ ${formatBRL(minDep)}.`;
      amountInput?.focus();
      return;
    }

    if (!getPlayerToken()) {
      showNaipeToast('Faça login novamente para gerar sua cobrança PIX.');
      openAuthModal('login');
      return;
    }

    const submitPixBtn = depositDrawerSheet.querySelector('.deposit-submit-pix');
    if (submitPixBtn) {
      submitPixBtn.disabled = true;
      submitPixBtn.textContent = 'Gerando QR Code PIX...';
    }

    let createdDeposit = null;
    try {
      const depRes = await naipeApi('/api/deposits', {
        method: 'POST',
        body: { amount: selectedNumeric }
      });
      createdDeposit = depRes?.deposit || null;
      if (!createdDeposit || !createdDeposit.pix_payload) {
        throw new Error('Não foi possível gerar o QR Code PIX na gateway.');
      }
      trackBrowserPixel(
        'InitiateCheckout',
        { value: selectedNumeric, currency: 'BRL', content_name: 'Deposito PIX Naipe' },
        `ic_${createdDeposit.pix_txid}`
      );
    } catch (err) {
      if (submitPixBtn) {
        submitPixBtn.disabled = false;
        submitPixBtn.textContent = 'Gerar PIX';
      }
      const errMsg = err?.message || 'Erro ao comunicar com a Gateway PIX. Tente novamente.';
      if (minHint) {
        minHint.style.color = '#B92B27';
        minHint.textContent = errMsg;
      }
      showNaipeToast(errMsg);
      return;
    }

    const createdDepositId = createdDeposit.id;
    const pixPayload = createdDeposit.pix_payload;
    const gatewayQrUrl = String(createdDeposit.qrcode_url || '').trim();
    const qrFallbackSvg = generatePixQrSvg(pixPayload);
    const qrVisualHtml = gatewayQrUrl
      ? `<img src="${gatewayQrUrl}" alt="QR Code PIX" class="pix-qr-gateway-img" id="pixGatewayQrImg" />`
      : qrFallbackSvg;

    const expectedPixBonus = calcDepositBonusAmount(createdDeposit.amount || selectedNumeric);
    const bodyEl = depositDrawerSheet.querySelector('.deposit-body');
    bodyEl.innerHTML = `
      <div class="pix-qr-step">
        ${expectedPixBonus > 0 ? `
          <div class="deposit-live-bonus-banner recognized" style="width:100%;margin-bottom:10px;">
            <span>🎁 Bônus garantido após pagar:</span>
            <span class="deposit-live-bonus-tag">+R$ ${formatBRL(expectedPixBonus)} BÔNUS</span>
          </div>
        ` : ''}
        <div class="pix-qr-top-bar">
          <span class="pix-qr-amount-badge">PIX gerado: R$ ${formatBRL(createdDeposit.amount || selectedNumeric)}</span>
          <span class="pix-qr-timer" id="pixExpireTimer">Expira em 14:59</span>
        </div>

        <div class="pix-qr-frame" id="pixQrFrameBox">
          ${qrVisualHtml}
        </div>
        <p class="pix-qr-helper">Escaneie o QR Code no app do seu banco ou copie o código abaixo</p>

        <div class="pix-copy-section">
          <span class="pix-copy-label">PIX COPIA E COLA</span>
          <div class="pix-copy-box">
            <span class="pix-copy-code" id="pixPayloadText">${pixPayload}</span>
            <button type="button" class="indique-copy-btn" id="btnCopyPixCode">
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                <rect x="6" y="6" width="9" height="9" rx="2" stroke="currentColor" stroke-width="1.6" />
                <path d="M12 6V4.6C12 3.72 11.28 3 10.4 3H4.6C3.72 3 3 3.72 3 4.6V10.4C3 11.28 3.72 12 4.6 12H6" stroke="currentColor" stroke-width="1.6" />
              </svg>
              <span>Copiar</span>
            </button>
          </div>
        </div>

        <div class="pix-live-status-box" id="pixLiveStatusBox">
          <span class="pix-live-pulse-dot" aria-hidden="true"></span>
          <span>Aguardando pagamento PIX... O saldo é adicionado automaticamente assim que confirmado.</span>
        </div>

        <button type="button" class="deposit-preset-btn" id="btnBackDepositValues" style="width:100%;margin-top:10px;">Alterar valor</button>
      </div>
    `;

    // Caso a URL externa da imagem QR falhe por rede do cliente, renderiza o QR SVG vetorial do código EMV real
    const qrImgEl = document.getElementById('pixGatewayQrImg');
    if (qrImgEl) {
      qrImgEl.addEventListener('error', () => {
        const frame = document.getElementById('pixQrFrameBox');
        if (frame) frame.innerHTML = qrFallbackSvg;
      });
    }

    clearPixDepositPolling();
    let remSec = 14 * 60 + 59;
    window.__pixCountdownTimer = setInterval(() => {
      remSec = Math.max(0, remSec - 1);
      const timerEl = document.getElementById('pixExpireTimer');
      if (!timerEl) {
        clearPixDepositPolling();
        return;
      }
      const mm = String(Math.floor(remSec / 60)).padStart(2, '0');
      const ss = String(remSec % 60).padStart(2, '0');
      timerEl.textContent = `Expira em ${mm}:${ss}`;
    }, 1000);

    document.getElementById('btnCopyPixCode')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(pixPayload).catch(() => {});
      showNaipeToast('Código PIX Copia e Cola copiado!');
    });

    document.getElementById('btnBackDepositValues')?.addEventListener('click', () => {
      clearPixDepositPolling();
      openDepositDrawer();
    });

    // Verificação automática instantânea via API/Gateway (sem botão de teste)
    let isApprovalHandled = false;
    let pollInFlight = false;

    const checkGatewayConfirmation = async () => {
      if (isApprovalHandled || pollInFlight || !createdDepositId) return;
      if (depositDrawerBackdrop?.classList.contains('hidden')) {
        clearPixDepositPolling();
        return;
      }
      pollInFlight = true;
      try {
        const statusRes = await naipeApi(`/api/deposits/status?id=${encodeURIComponent(createdDepositId)}`);
        if (isApprovalHandled) return;

        if (statusRes?.status === 'paid') {
          isApprovalHandled = true;
          clearPixDepositPolling();

          const creditedAmount = Number(statusRes.deposit?.amount || selectedNumeric);
          const creditedBonus = calcDepositBonusAmount(creditedAmount);
          if (statusRes.user) {
            applyServerUserPayload({ user: statusRes.user });
          } else if (state.user) {
            state.user.balance = Number(((state.user.balance || 0) + creditedAmount).toFixed(2));
            if (creditedBonus > 0) {
              state.user.bonus = Number(((state.user.bonus || 0) + creditedBonus).toFixed(2));
            }
          }

          trackBrowserPixel(
            'Purchase',
            { value: creditedAmount, currency: 'BRL', content_name: 'Deposito PIX Naipe' },
            statusRes.fbEventId || ''
          );

          state.transactions.unshift({ label: 'Depósito PIX', amount: creditedAmount });
          if (creditedBonus > 0) {
            state.transactions.unshift({ label: 'Bônus de Depósito PIX', amount: creditedBonus });
          }
          syncAuthHeader();
          if (state.activeTab === 'perfil' || state.activeTab === 'carteira') {
            renderSecondaryTab(state.activeTab);
          }
          closeDepositDrawer();
          showNaipeToast(
            creditedBonus > 0
              ? `PIX de R$ ${formatBRL(creditedAmount)} confirmado + R$ ${formatBRL(creditedBonus)} de Bônus adicionado!`
              : `Depósito de R$ ${formatBRL(creditedAmount)} aprovado! Saldo creditado.`
          );
          if (pendingTableContext) {
            const { game, ticket } = pendingTableContext;
            pendingTableContext = null;
            openTicketModal(game, ticket);
          }
        } else if (statusRes?.status === 'cancelled' || statusRes?.status === 'expired') {
          isApprovalHandled = true;
          clearPixDepositPolling();
          showNaipeToast('Esta cobrança PIX expirou ou foi cancelada. Gere um novo PIX.');
          openDepositDrawer();
        }
      } catch {
        // Continua verificando silenciosamente no próximo ciclo
      } finally {
        pollInFlight = false;
      }
    };

    window.__pixPollTimer = setInterval(checkGatewayConfirmation, 3000);
    window.__pixVisibilityHandler = () => {
      if (document.visibilityState === 'visible') {
        checkGatewayConfirmation();
      }
    };
    document.addEventListener('visibilitychange', window.__pixVisibilityHandler);
  });
}

function openModal(html) {
  modalBody.innerHTML = html;
  modalBackdrop.classList.remove('hidden');
}

function closeModal() {
  modalBackdrop.classList.add('hidden');
  modalBody.innerHTML = '';
}

function closeAuthSheet() {
  authSheetOverlay.classList.add('hidden');
  authSheetContent.innerHTML = '';
  document.body.style.overflow = '';
}

const GOOGLE_G_SVG = `
  <svg class="auth-google-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
`;

const EYE_OPEN_SVG = `
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2.1 12C3.8 7.9 7.5 5.2 12 5.2C16.5 5.2 20.2 7.9 21.9 12C20.2 16.1 16.5 18.8 12 18.8C7.5 18.8 3.8 16.1 2.1 12Z"/>
    <circle cx="12" cy="12" r="3.2"/>
  </svg>
`;

const EYE_OFF_SVG = `
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-4.5 0-8.2-2.7-9.9-7a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4.2c4.5 0 8.2 2.7 9.9 7a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
    <line x1="2" y1="2" x2="22" y2="22"/>
  </svg>
`;

const CLOSE_X_SVG = `
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
    <line x1="3.5" y1="3.5" x2="12.5" y2="12.5"/>
    <line x1="12.5" y1="3.5" x2="3.5" y2="12.5"/>
  </svg>
`;

function completeLoginSession(displayName, options = {}) {
  const { isNewRegistration = false, email = '', phone = '', cpf = '', serverPayload = null } = options;

  if (serverPayload && serverPayload.user) {
    if (serverPayload.token) setPlayerToken(serverPayload.token);
    applyServerUserPayload(serverPayload);
  } else {
    const cleanCpf = cpf.replace(/\D/g, '');
    const cpfMasked = cleanCpf.length >= 9
      ? `***.${cleanCpf.slice(3, 6)}.${cleanCpf.slice(6, 9)}-**`
      : '***.209.144-**';

    state.user = {
      name: displayName || 'Julio',
      nickname: '',
      email: email || 'financeiro.autoparts.jaragua@gmail.com',
      phone: phone || '+55 (47) 99147-7590',
      cpfMasked,
      wageredSinceWithdraw: 0,
      balance: 0.0,
      bonus: 0.0
    };
  }

  syncAuthHeader();
  sendLivePresencePing();
  renderGames();
  closeAuthSheet();

  if (state.activeTab === 'perfil') {
    renderSecondaryTab('perfil');
  }

  if (isNewRegistration) {
    if (serverPayload?.fbEventId) {
      trackBrowserPixel('CompleteRegistration', { status: true }, serverPayload.fbEventId);
    }
    openDepositBonusPromoModal();
    showNaipeToast('Cadastro concluído. Aproveite seu bônus de depósito!', 3800);
    return;
  }

  if (pendingTableContext && getPlayableBalance() >= pendingTableContext.ticket.amount) {
    const { game, ticket } = pendingTableContext;
    pendingTableContext = null;
    openTicketModal(game, ticket);
    return;
  }

  openDepositBonusPromoModal();
}

function wirePasswordToggle() {
  const toggleBtn = document.getElementById('btnTogglePassEye');
  const passInput = document.getElementById('authInputPassword');
  if (!toggleBtn || !passInput) return;
  toggleBtn.addEventListener('click', () => {
    const showing = passInput.type === 'text';
    passInput.type = showing ? 'password' : 'text';
    toggleBtn.innerHTML = showing ? EYE_OPEN_SVG : EYE_OFF_SVG;
  });
}

function openSupportNotice(returnMode) {
  authSheetContent.innerHTML = `
    <button type="button" class="auth-close-btn" id="btnCloseAuthSheet" aria-label="Fechar">${CLOSE_X_SVG}</button>
    <h2 class="auth-heading auth-heading-login">Fale com o suporte</h2>
    <p class="auth-subheading">Nosso atendimento funciona 24h por dia para ajudar com conta, PIX e mesas.</p>
    <div class="auth-field-group">
      <label class="auth-field-label" for="supportMsg">COMO PODEMOS AJUDAR?</label>
      <input id="supportMsg" class="auth-input" type="text" placeholder="Descreva sua dúvida..." />
    </div>
    <button type="button" class="auth-submit-green" id="btnSendSupport">Iniciar atendimento</button>
    <div class="auth-footer-links">
      <p class="auth-footer-line"><button type="button" class="auth-link-btn" id="btnBackToAuth">Voltar</button></p>
    </div>
  `;
  document.getElementById('btnCloseAuthSheet')?.addEventListener('click', closeAuthSheet);
  document.getElementById('btnBackToAuth')?.addEventListener('click', () => openAuthModal(returnMode));
  document.getElementById('btnSendSupport')?.addEventListener('click', () => {
    closeAuthSheet();
    openModal(`
      <h3 class="modal-title">Suporte Naipe</h3>
      <p class="modal-subtitle" style="margin-top:8px;line-height:1.5;">Chamado registrado! Um atendente responderá em instantes.</p>
      <button type="button" class="btn-primary-cream" id="btnOkSupport">Entendi</button>
    `);
    document.getElementById('btnOkSupport')?.addEventListener('click', closeModal);
  });
}

function openForgotPasswordView() {
  authSheetContent.innerHTML = `
    <button type="button" class="auth-close-btn" id="btnCloseAuthSheet" aria-label="Fechar">${CLOSE_X_SVG}</button>
    <h2 class="auth-heading auth-heading-login">Recuperar senha</h2>
    <p class="auth-subheading">Informe seu e-mail cadastrado para receber o link de redefinição.</p>
    <form id="forgotPassForm">
      <div class="auth-field-group">
        <label class="auth-field-label" for="forgotEmail">E-MAIL</label>
        <input id="forgotEmail" class="auth-input" type="email" placeholder="voce@email.com" required />
      </div>
      <button type="submit" class="auth-submit-green">Enviar link de recuperação</button>
    </form>
    <div class="auth-footer-links">
      <p class="auth-footer-line">Lembrou a senha? <button type="button" class="auth-link-btn" id="btnBackLogin">Entrar</button></p>
    </div>
  `;
  document.getElementById('btnCloseAuthSheet')?.addEventListener('click', closeAuthSheet);
  document.getElementById('btnBackLogin')?.addEventListener('click', () => openAuthModal('login'));
  document.getElementById('forgotPassForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    openAuthModal('login');
  });
}

function openRegisterStep2() {
  authSheetContent.innerHTML = `
    <button type="button" class="auth-close-btn" id="btnCloseAuthSheet" aria-label="Fechar">${CLOSE_X_SVG}</button>

    <div class="auth-step-header">
      <span class="auth-step-label">2 DE 2</span>
      <div class="auth-step-bars">
        <div class="auth-step-bar active"></div>
        <div class="auth-step-bar active"></div>
      </div>
    </div>

    <h2 class="auth-heading">Falta pouco</h2>
    <p class="auth-subheading">Informe seu CPF para saques via PIX e seu celular.</p>

    <form id="registerStep2Form">
      <div class="auth-field-group">
        <label class="auth-field-label" for="authInputCpf">CPF</label>
        <input id="authInputCpf" class="auth-input" type="text" placeholder="000.000.000-00" inputmode="numeric" required />
      </div>

      <div class="auth-field-group">
        <label class="auth-field-label" for="authInputPhone">CELULAR</label>
        <input id="authInputPhone" class="auth-input" type="tel" placeholder="(11) 99999-9999" inputmode="tel" required />
      </div>

      <button type="submit" class="auth-submit-green">Concluir cadastro</button>
    </form>

    <div class="auth-footer-links">
      <p class="auth-footer-line"><button type="button" class="auth-link-btn" id="btnBackStep1">Voltar para etapa anterior</button></p>
      <p class="auth-footer-line">Precisa de ajuda? <button type="button" class="auth-link-btn" id="btnAuthSupport">Fale com o suporte</button></p>
    </div>
  `;

  document.getElementById('btnCloseAuthSheet')?.addEventListener('click', closeAuthSheet);
  document.getElementById('btnBackStep1')?.addEventListener('click', () => openAuthModal('register'));
  document.getElementById('btnAuthSupport')?.addEventListener('click', () => openSupportNotice('register'));
  document.getElementById('registerStep2Form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const rawPhone = document.getElementById('authInputPhone')?.value.trim() || '';
    const rawCpf = document.getElementById('authInputCpf')?.value.trim() || '';
    const formattedPhone = rawPhone ? (rawPhone.startsWith('+') ? rawPhone : `+55 ${rawPhone}`) : '+55 (47) 99147-7590';
    const submitBtn = e.target.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const regRes = await naipeApi('/api/auth/register', {
        method: 'POST',
        body: {
          name: registerDraft.name || 'Julio',
          email: registerDraft.email,
          password: registerDraft.password || '123456',
          cpf: rawCpf,
          phone: formattedPhone
        }
      });
      completeLoginSession(regRes.user?.name || registerDraft.name || 'Julio', {
        isNewRegistration: true,
        serverPayload: regRes
      });
    } catch (err) {
      if (submitBtn) submitBtn.disabled = false;
      showNaipeToast(err.message || 'Erro ao salvar seu cadastro no servidor. Tente novamente.');
    }
  });
}

function openAuthModal(mode) {
  closeModal();
  const isLogin = mode === 'login';
  authSheetOverlay.classList.remove('hidden');
  authSheetOverlay.scrollTop = 0;
  document.body.style.overflow = 'hidden';

  if (isLogin) {
    authSheetContent.innerHTML = `
      <button type="button" class="auth-close-btn" id="btnCloseAuthSheet" aria-label="Fechar">${CLOSE_X_SVG}</button>

      <h2 class="auth-heading auth-heading-login">Bem-vindo de<br>volta</h2>
      <p class="auth-subheading" style="margin-bottom:20px;">Entre para sentar numa mesa.</p>

      <form id="authLoginForm">
        <div class="auth-field-group">
          <label class="auth-field-label" for="authInputEmail">E-MAIL</label>
          <input id="authInputEmail" class="auth-input" type="email" placeholder="voce@email.com" required />
        </div>

        <div class="auth-field-group">
          <label class="auth-field-label" for="authInputPassword">SENHA</label>
          <div class="auth-input-wrap">
            <input id="authInputPassword" class="auth-input has-eye" type="password" placeholder="Sua senha" required />
            <button type="button" class="auth-eye-btn" id="btnTogglePassEye" aria-label="Mostrar senha">${EYE_OPEN_SVG}</button>
          </div>
          <div class="auth-forgot-row">
            <button type="button" class="auth-link-btn" id="btnForgotPass">Esqueci minha senha</button>
          </div>
        </div>

        <button type="submit" class="auth-submit-green">Entrar</button>
      </form>

      <div class="auth-footer-links">
        <p class="auth-footer-line">Ainda não tem conta? <button type="button" class="auth-link-btn" id="btnSwitchToRegister">Criar conta</button></p>
        <p class="auth-footer-line">Precisa de ajuda? <button type="button" class="auth-link-btn" id="btnAuthSupport">Fale com o suporte</button></p>
      </div>
    `;

    wirePasswordToggle();
    document.getElementById('btnCloseAuthSheet')?.addEventListener('click', () => {
      pendingTableContext = null;
      closeAuthSheet();
    });
    document.getElementById('btnForgotPass')?.addEventListener('click', openForgotPasswordView);
    document.getElementById('btnSwitchToRegister')?.addEventListener('click', () => openAuthModal('register'));
    document.getElementById('btnAuthSupport')?.addEventListener('click', () => openSupportNotice('login'));
    document.getElementById('authLoginForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailVal = document.getElementById('authInputEmail')?.value.trim() || '';
      const passVal = document.getElementById('authInputPassword')?.value || '';
      const submitBtn = e.target.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const loginRes = await naipeApi('/api/auth/login', {
          method: 'POST',
          body: { email: emailVal, password: passVal }
        });
        completeLoginSession(loginRes.user?.name || 'Julio', {
          email: emailVal,
          serverPayload: loginRes
        });
      } catch (err) {
        if (submitBtn) submitBtn.disabled = false;
        showNaipeToast(err.message || 'E-mail ou senha inválidos.');
      }
    });
    return;
  }

  // Register (Step 1 of 2) — exact replica of "Crie sua conta"
  authSheetContent.innerHTML = `
    <button type="button" class="auth-close-btn" id="btnCloseAuthSheet" aria-label="Fechar">${CLOSE_X_SVG}</button>

    <div class="auth-step-header">
      <span class="auth-step-label">1 DE 2</span>
      <div class="auth-step-bars">
        <div class="auth-step-bar active"></div>
        <div class="auth-step-bar"></div>
      </div>
    </div>

    <h2 class="auth-heading">Crie sua conta</h2>
    <p class="auth-subheading" style="margin-bottom:20px;">Leva um minuto. Depois é só o CPF e o celular.</p>

    <form id="authRegisterForm">
      <div class="auth-field-group">
        <label class="auth-field-label" for="authInputName">NOME</label>
        <input id="authInputName" class="auth-input" type="text" placeholder="Como podemos te chamar?" value="${registerDraft.name}" required />
      </div>

      <div class="auth-field-group">
        <label class="auth-field-label" for="authInputEmail">E-MAIL</label>
        <input id="authInputEmail" class="auth-input" type="email" placeholder="voce@email.com" value="${registerDraft.email}" required />
      </div>

      <div class="auth-field-group">
        <label class="auth-field-label" for="authInputPassword">SENHA</label>
        <div class="auth-input-wrap">
          <input id="authInputPassword" class="auth-input has-eye" type="password" minlength="6" placeholder="Crie uma senha" required />
          <button type="button" class="auth-eye-btn" id="btnTogglePassEye" aria-label="Mostrar senha">${EYE_OPEN_SVG}</button>
        </div>
        <p class="auth-field-hint">Use pelo menos 6 caracteres.</p>
      </div>

      <button type="submit" class="auth-submit-green">Criar minha conta</button>
    </form>

    <div class="auth-footer-links">
      <p class="auth-footer-line">Já tem conta? <button type="button" class="auth-link-btn" id="btnSwitchToLogin">Entrar</button></p>
      <p class="auth-footer-line">Precisa de ajuda? <button type="button" class="auth-link-btn" id="btnAuthSupport">Fale com o suporte</button></p>
    </div>
  `;

  wirePasswordToggle();
  document.getElementById('btnCloseAuthSheet')?.addEventListener('click', () => {
    pendingTableContext = null;
    closeAuthSheet();
  });
  document.getElementById('btnSwitchToLogin')?.addEventListener('click', () => openAuthModal('login'));
  document.getElementById('btnAuthSupport')?.addEventListener('click', () => openSupportNotice('register'));
  document.getElementById('authRegisterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    registerDraft.name = document.getElementById('authInputName')?.value.trim() || '';
    registerDraft.email = document.getElementById('authInputEmail')?.value.trim() || '';
    registerDraft.password = document.getElementById('authInputPassword')?.value || '123456';
    openRegisterStep2();
  });
}

function launchPlayableTable(game, ticket, customOpponent) {
  if (!ensureAuthenticatedAndFundedForTable(game, ticket)) return;
  closeModal();
  if (!window.NaipeGameEngine) return;

  window.NaipeGameEngine.startTable(game, ticket, {
    onMatchStart({ opponent, netPrize, isArena }) {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const matchRecord = {
        id: `#NP-${Math.floor(1000 + Math.random() * 9000)}`,
        gameId: game.id,
        gameTitle: game.title,
        gameIcon: game.icon,
        modeShort: game.hasModes ? (isArena ? 'ARENA' : 'SOLO') : 'MESA',
        opponent,
        entry: ticket.amount,
        netPrize,
        score: 'Em andamento',
        status: 'em_andamento',
        seedHash: generateSeedHash(),
        startedAt: `Hoje, ${hh}:${mm}`
      };

      const paidReal = Math.min(Number(state.user.balance || 0), ticket.amount);
      const paidBonus = Number((ticket.amount - paidReal).toFixed(2));
      state.user.balance = Math.max(0, Number(((state.user.balance || 0) - paidReal).toFixed(2)));
      state.user.bonus = Math.max(0, Number(((state.user.bonus || 0) - paidBonus).toFixed(2)));
      state.user.wageredTotal = Number(((state.user.wageredTotal || 0) + ticket.amount).toFixed(2));
      state.user.wageredSinceWithdraw = Number(((state.user.wageredSinceWithdraw ?? 0) + paidReal).toFixed(2));
      if (state.user.wageredTotal >= 10 && !state.user.missionBonusClaimed) {
        state.user.missionBonusClaimed = true;
        state.user.bonus = Number(((state.user.bonus || 0) + 20).toFixed(2));
      }
      state.transactions.unshift({ label: `Entrada • ${game.title}`, amount: -ticket.amount });
      state.matches.unshift(matchRecord);
      syncAuthHeader();

      if (getPlayerToken()) {
        matchRecord._startPromise = naipeApi('/api/matches/start', {
          method: 'POST',
          body: {
            matchCode: matchRecord.id,
            gameId: game.id,
            gameTitle: game.title,
            mode: matchRecord.modeShort,
            opponent,
            entry: ticket.amount,
            fee: ticket.feeNum || 0,
            netPrize,
            seedHash: matchRecord.seedHash
          }
        })
          .then((res) => {
            if (res?.bot_win_rate_pct !== undefined) {
              state.publicConfig.bot_win_rate_pct = Number(res.bot_win_rate_pct);
              window.NaipeGameEngine?.setSessionBotWinRate?.(Number(res.bot_win_rate_pct));
            }
            if (res?.match?.id) matchRecord.dbId = res.match.id;
            if (res?.user) {
              state.user.balance = Number(res.user.balance);
              if (res.user.bonus_balance !== undefined) {
                state.user.bonus = Number(res.user.bonus_balance);
              }
              syncAuthHeader();
            }
            return res?.match?.id || null;
          })
          .catch((err) => {
            window.NaipeGameEngine?.closeTable?.();
            if (err?.status === 401 || err?.status === 404 || String(err?.message || '').includes('USUARIO_NAO_ENCONTRADO')) {
              state.user = null;
              setPlayerToken('');
              syncAuthHeader();
              pendingTableContext = { game, ticket };
              openAuthModal('register');
              showNaipeToast('Crie sua conta ou faça login para jogar.');
            } else {
              naipeApi('/api/me').then((me) => {
                if (me?.user) {
                  applyServerUserPayload(me);
                  syncAuthHeader();
                }
              }).catch(() => {});
              pendingTableContext = { game, ticket };
              openDepositDrawer();
              showNaipeToast(err?.message || 'Saldo insuficiente para entrar nesta mesa.');
            }
            return null;
          });
      }

      return matchRecord;
    },

    onMatchFinish({ matchRecord, didWin, finalScoreStr, netPrize, ticket: finishedTicket }) {
      matchRecord.status = didWin ? 'vitoria' : 'derrota';
      matchRecord.score = finalScoreStr;

      const entryAmt = finishedTicket ? finishedTicket.amount : ticket.amount;
      const xpEarned = Math.max(25, Math.round(entryAmt * 100));
      const prevXp = typeof state.user.xp === 'number' ? state.user.xp : 0;
      state.user.xp = prevXp + xpEarned;

      const ptsEarned = didWin ? Math.max(25, Math.round(netPrize * 100)) : 0;
      state.user.rankingPts = (state.user.rankingPts || 0) + ptsEarned;

      if (didWin) {
        state.user.balance = Number((state.user.balance + netPrize).toFixed(2));
        state.transactions.unshift({ label: `Prêmio • ${game.title} (${matchRecord.id})`, amount: netPrize });
      }
      syncAuthHeader();

      if (getPlayerToken()) {
        Promise.resolve(matchRecord._startPromise || matchRecord.dbId)
          .then((resolvedId) => {
            const targetMatchId = matchRecord.dbId || resolvedId;
            if (!targetMatchId) return null;
            return naipeApi('/api/matches/finish', {
              method: 'POST',
              body: {
                matchId: targetMatchId,
                didWin,
                finalScore: finalScoreStr
              }
            });
          })
          .then((res) => {
            if (res?.user) {
              applyServerUserPayload({ user: res.user });
              syncAuthHeader();
            }
          })
          .catch(() => {});
      }

      if (state.activeTab === 'partidas' || state.activeTab === 'carteira' || state.activeTab === 'perfil' || state.activeTab === 'recompensas') {
        renderSecondaryTab(state.activeTab);
      }

      const xpTarget = 4500;
      const xpRemaining = Math.max(0, xpTarget - (state.user.xp % xpTarget));
      const xpPct = Math.min(100, Math.max(8, ((state.user.xp % xpTarget) / xpTarget) * 100));
      const prizeZoneTarget = 42637050;
      const ptsToZone = Math.max(0, prizeZoneTarget - state.user.rankingPts);

      return {
        xpEarned,
        xpRemaining,
        xpPct,
        ptsEarned,
        ptsToZone
      };
    },

    onReplayRequest(g, t) {
      openTicketModal(g, t);
    },

    onOpenPartidas() {
      switchTab('partidas');
    },

    onOpenRanking() {
      switchTab('ranking');
    }
  }, customOpponent, {
    botWinRatePct: Number(state.publicConfig?.bot_win_rate_pct ?? 100)
  });
}

function openTicketModal(game, ticket) {
  if (!ensureAuthenticatedAndFundedForTable(game, ticket)) return;

  if (game.id === 'domino') {
    openDominoMatchmakingSheet(game, ticket);
    return;
  }

  // Open the authentic 2-stage "RIO DE JANEIRO — Aguardando jogadores -> Mesa completa" matchmaking sheet!
  openCardGameMatchmakingSheet(game, ticket);
}

// ==================== EVENT LISTENERS ====================
document.getElementById('categoryFilters')?.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-pill');
  if (!btn) return;
  const filter = btn.dataset.filter;
  state.activeFilter = (state.activeFilter === filter && filter !== 'all') ? 'all' : filter;

  document.querySelectorAll('.filter-pill').forEach((p) => {
    p.classList.toggle('active', p.dataset.filter === state.activeFilter);
  });

  renderGames();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

sectionsContainer?.addEventListener('click', (e) => {
  const modeBtn = e.target.closest('[data-game-mode]');
  if (modeBtn) {
    const gameId = modeBtn.dataset.gameMode;
    const mode = modeBtn.dataset.mode;
    const game = GAMES_DATA.find((g) => g.id === gameId);
    if (game && game.activeMode !== mode) {
      game.activeMode = mode;
      renderGames();
    }
    return;
  }

  const ticketBtn = e.target.closest('.ticket-card');
  if (ticketBtn) {
    const game = GAMES_DATA.find((g) => g.id === ticketBtn.dataset.gameId);
    const ticket = game?.tickets[Number(ticketBtn.dataset.ticketIdx)];
    if (game && ticket && !ticketBtn.classList.contains('is-entering')) {
      // Se não estiver cadastrado/logado ou sem saldo, abre direto o Cadastro ou Depósito sem mostrar "Entrando..."
      if (!ensureAuthenticatedAndFundedForTable(game, ticket)) {
        return;
      }

      // Brief "Entrando..." pill animation right over the clicked ticket (00:02 in video!)
      ticketBtn.classList.add('is-entering');
      const pill = document.createElement('span');
      pill.className = 'ticket-entering-pill';
      pill.textContent = 'Entrando...';
      ticketBtn.appendChild(pill);

      setTimeout(() => {
        pill.remove();
        ticketBtn.classList.remove('is-entering');
        openTicketModal(game, ticket);
      }, 320);
    }
  }
});

document.querySelector('.bottom-nav')?.addEventListener('click', (e) => {
  const navBtn = e.target.closest('.nav-item');
  if (!navBtn) return;
  switchTab(navBtn.dataset.tab);
});

document.getElementById('brandLogo')?.addEventListener('click', (e) => {
  e.preventDefault();
  state.activeFilter = 'all';
  document.querySelectorAll('.filter-pill').forEach((p) => {
    p.classList.toggle('active', p.dataset.filter === 'all');
  });
  switchTab('jogar');
  renderGames();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const socialSheetOverlay = document.getElementById('socialSheetOverlay');
const socialSheetContent = document.getElementById('socialSheetContent');

const SOCIAL_SEARCH_POOL = [
  'PedroV', 'GustavoCGE', 'MatheusMG', 'LucasRJ', 'BrunoParana', 'NandoPiaui',
  'ReiDoZap_SP', 'Mineiro7Copas', 'LeoBaiano', 'Caio Floripa', 'ThiagoGO',
  'RafaCuritiba', 'DiegoRecife', 'GuiBH', 'ViniSantos', 'Felipeca07'
];

function closeSocialSheet() {
  socialSheetOverlay?.classList.add('hidden');
  if (socialSheetContent) socialSheetContent.innerHTML = '';
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
}

function openSocialSheet(initialTab = 'amigos') {
  if (!state.user) {
    openAuthModal('login');
    return;
  }
  closeModal();
  if (!socialSheetOverlay || !socialSheetContent) return;

  if (!state.socialSentRequests) state.socialSentRequests = [];

  let activeSocialTab = initialTab;
  let searchQuery = '';

  socialSheetOverlay.classList.remove('hidden');
  socialSheetOverlay.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';

  const displayName = (state.user.nickname || state.user.name || 'Julio').trim();
  const userInitial = (displayName.charAt(0) || 'J').toUpperCase();

  // Exact vector icons from screenshots 1, 2, 3
  const TWO_PEOPLE_SOLID_SVG = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="8.5" r="2.8" fill="currentColor" />
      <path d="M3.6 18.2C3.6 15.4 5.9 13.7 9 13.7C12.1 13.7 14.4 15.4 14.4 18.2H3.6Z" fill="currentColor" />
      <circle cx="15.8" cy="8.5" r="2.6" fill="currentColor" />
      <path d="M15.1 13.8C18 14 20.2 15.6 20.2 18.2H15.6C15.6 16.5 15 15 14.1 14C14.4 13.9 14.7 13.8 15.1 13.8Z" fill="currentColor" />
    </svg>
  `;

  const USER_PLUS_OUTLINE_SVG = `
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="10" cy="8.2" r="3.6" />
      <path d="M4.2 18.6C4.9 15.6 7.2 14.1 10 14.1C11.3 14.1 12.5 14.4 13.5 15.1" />
      <line x1="17.6" y1="14.2" x2="17.6" y2="19.8" />
      <line x1="14.8" y1="17" x2="20.4" y2="17" />
    </svg>
  `;

  const PRIVATE_TABLE_CARD_LOCK_SVG = `
    <svg class="social-card-illus" viewBox="0 0 42 40" fill="none" aria-hidden="true">
      <!-- Tilted Cream Playing Card with Club -->
      <g transform="translate(3, 3) rotate(-10 11 15)">
        <rect x="0" y="0" width="21" height="29" rx="3.2" fill="#F4EBDA" stroke="#0A1E4E" stroke-width="1.8" />
        <circle cx="3.8" cy="4.4" r="1" fill="#0A1E4E" />
        <path d="M10.5 8.8C9.2 8.8 8.2 9.8 8.2 11C8.2 11.7 8.5 12.3 9 12.7C8.6 12.6 8.3 12.5 7.9 12.5C6.6 12.5 5.6 13.5 5.6 14.8C5.6 16.1 6.6 17.1 7.9 17.1C8.8 17.1 9.6 16.6 10 15.8L9.1 19H11.9L11 15.8C11.4 16.6 12.2 17.1 13.1 17.1C14.4 17.1 15.4 16.1 15.4 14.8C15.4 13.5 14.4 12.5 13.1 12.5C12.7 12.5 12.4 12.6 12 12.7C12.5 12.3 12.8 11.7 12.8 11C12.8 9.8 11.8 8.8 10.5 8.8Z" fill="#0A1E4E" />
      </g>
      <!-- Gold Padlock -->
      <path d="M19.5 19.5V15.5C19.5 12.7 21.7 10.5 24.5 10.5C27.3 10.5 29.5 12.7 29.5 15.5V19.5" stroke="#0A1E4E" stroke-width="2.4" stroke-linecap="round" />
      <rect x="15.5" y="18.8" width="18" height="14.8" rx="3.4" fill="#EEB238" stroke="#0A1E4E" stroke-width="1.8" />
      <circle cx="24.5" cy="24.8" r="1.5" fill="#0A1E4E" />
      <line x1="24.5" y1="25.8" x2="24.5" y2="29.2" stroke="#0A1E4E" stroke-width="1.8" stroke-linecap="round" />
    </svg>
  `;

  const INVITE_TABLE_CARDS_PLUS_SVG = `
    <svg class="social-card-illus" viewBox="0 0 42 40" fill="none" aria-hidden="true">
      <!-- Left Tilted Green Card with Cream Heart -->
      <g transform="translate(3, 4) rotate(-11 9 13)">
        <rect x="0" y="0" width="18.5" height="26" rx="3" fill="#1F9E63" stroke="#0A1E4E" stroke-width="1.8" />
        <circle cx="3.5" cy="4" r="0.9" fill="#F4EBDA" />
        <path d="M9.3 17.6C8.5 16.8 4.4 13.6 4.4 10.8C4.4 9.1 5.7 8 7.1 8C8.1 8 8.9 8.6 9.3 9.4C9.7 8.6 10.5 8 11.5 8C12.9 8 14.2 9.1 14.2 10.8C14.2 13.6 10.1 16.8 9.3 17.6Z" fill="#F4EBDA" />
      </g>
      <!-- Right Tilted Gold Card with Red Diamond -->
      <g transform="translate(15, 4) rotate(8 9 13)">
        <rect x="0" y="0" width="18.5" height="26" rx="3" fill="#EBA738" stroke="#0A1E4E" stroke-width="1.8" />
        <circle cx="3.5" cy="4" r="0.9" fill="#0A1E4E" />
        <polygon points="9.3,8.2 13.6,13.2 9.3,18.2 5,13.2" fill="#C93F2B" />
      </g>
      <!-- Bottom-Right Mint Circle with Plus -->
      <circle cx="29.5" cy="29.5" r="7" fill="#3FD394" stroke="#0A1E4E" stroke-width="1.8" />
      <line x1="29.5" y1="26.3" x2="29.5" y2="32.7" stroke="#0A1E4E" stroke-width="1.85" stroke-linecap="round" />
      <line x1="26.3" y1="29.5" x2="32.7" y2="29.5" stroke="#0A1E4E" stroke-width="1.85" stroke-linecap="round" />
    </svg>
  `;

  const RIGHT_ARROW_SVG = `
    <svg class="social-card-arrow" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="3.5" y1="9" x2="14.5" y2="9" />
      <polyline points="10,4.5 14.5,9 10,13.5" />
    </svg>
  `;

  function buildSearchResultsHtml(q) {
    const trimmed = q.trim();
    if (trimmed.length < 2) {
      return `<p class="social-search-hint">Digite pelo menos 2 letras do apelido de quem você quer adicionar.</p>`;
    }
    const lower = trimmed.toLowerCase();
    const matches = SOCIAL_SEARCH_POOL.filter((n) => n.toLowerCase().includes(lower) && n.toLowerCase() !== displayName.toLowerCase());
    if (!matches.some((n) => n.toLowerCase() === lower) && trimmed.length >= 3) {
      matches.unshift(trimmed);
    }
    const shown = matches.slice(0, 5);
    if (shown.length === 0) {
      return `<p class="social-search-hint">Nenhum jogador encontrado com "${trimmed}".</p>`;
    }
    return `
      <div class="social-search-results">
        ${shown.map((nick) => {
          const alreadySent = state.socialSentRequests.includes(nick);
          return `
            <div class="social-result-row">
              <div class="social-result-left">
                <span class="social-result-av">${nick.charAt(0).toUpperCase()}</span>
                <span class="social-result-nick">${nick}</span>
              </div>
              <button type="button" class="social-result-add-btn ${alreadySent ? 'sent' : ''}" data-social-add="${nick}" ${alreadySent ? 'disabled' : ''}>
                ${alreadySent ? 'Enviado ✓' : 'Adicionar'}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderSocialTabContent() {
    let centerTabHtml = '';
    if (activeSocialTab === 'amigos') {
      centerTabHtml = `
        <div class="social-empty-card">
          <div class="social-empty-icon-circle">${TWO_PEOPLE_SOLID_SVG}</div>
          <h2 class="social-empty-heading">Você ainda não tem<br>amigos por aqui.</h2>
          <p class="social-empty-desc">Busque pelo apelido de quem você quer chamar para jogar junto.</p>
          <button type="button" class="social-add-friends-cta" id="btnSocialGoAdicionar">
            ${USER_PLUS_OUTLINE_SVG}
            <span>Adicionar amigos</span>
          </button>
        </div>
      `;
    } else if (activeSocialTab === 'pedidos') {
      centerTabHtml = `
        <div class="social-empty-card">
          <div class="social-empty-icon-circle">${USER_PLUS_OUTLINE_SVG}</div>
          <h2 class="social-empty-heading">Nenhum pedido por aqui.</h2>
          <p class="social-empty-desc">Os pedidos de amizade e os convites de grupo para jogar junto aparecem aqui.</p>
        </div>
      `;
    } else {
      centerTabHtml = `
        <div class="social-adicionar-wrap">
          <div class="social-search-box">
            <svg class="social-search-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="9" cy="9" r="5.8" />
              <line x1="13.4" y1="13.4" x2="17.2" y2="17.2" />
            </svg>
            <input id="socialSearchInput" class="social-search-input" type="text" placeholder="Buscar pelo apelido" value="${searchQuery}" autocomplete="off" />
          </div>
          <div id="socialSearchDynamicArea">
            ${buildSearchResultsHtml(searchQuery)}
          </div>
        </div>
      `;
    }

    socialSheetContent.innerHTML = `
      <div class="social-top-header">
        <div class="social-brand-left">
          <div class="social-user-circle">${userInitial}</div>
          <div class="social-title-wrap">
            <h1 class="social-main-title">Social</h1>
            <span class="social-user-sub">${displayName}</span>
          </div>
        </div>
        <button type="button" class="social-close-btn" id="btnCloseSocialSheet" aria-label="Fechar">${CLOSE_X_SVG}</button>
      </div>

      <div class="social-group-info-box">
        Chame um amigo para o seu grupo: quando você sentar numa mesa, o seu parceiro é chamado para entrar junto.
      </div>

      <div class="social-tabs-pill" role="tablist">
        <button type="button" class="social-tab-btn ${activeSocialTab === 'amigos' ? 'active' : ''}" data-social-tab="amigos" role="tab" aria-selected="${activeSocialTab === 'amigos'}">Amigos</button>
        <button type="button" class="social-tab-btn ${activeSocialTab === 'pedidos' ? 'active' : ''}" data-social-tab="pedidos" role="tab" aria-selected="${activeSocialTab === 'pedidos'}">Pedidos</button>
        <button type="button" class="social-tab-btn ${activeSocialTab === 'adicionar' ? 'active' : ''}" data-social-tab="adicionar" role="tab" aria-selected="${activeSocialTab === 'adicionar'}">Adicionar</button>
      </div>

      <div class="social-tab-panel">
        ${centerTabHtml}
      </div>

      <div class="social-bottom-dock">
        <hr class="social-bottom-divider" />
        <div class="social-bottom-cards-grid">
          <button type="button" class="social-action-card private-blue" id="btnSocialPrivateTable">
            <div class="social-card-top-row">
              ${PRIVATE_TABLE_CARD_LOCK_SVG}
              ${RIGHT_ARROW_SVG}
            </div>
            <div>
              <strong class="social-card-title">Mesa privada</strong>
              <span class="social-card-sub">Com senha ou pelo<br>número</span>
            </div>
          </button>

          <button type="button" class="social-action-card invite-green" id="btnSocialInviteTable">
            <div class="social-card-top-row">
              ${INVITE_TABLE_CARDS_PLUS_SVG}
              ${RIGHT_ARROW_SVG}
            </div>
            <div>
              <strong class="social-card-title">Convidar para uma<br>mesa</strong>
              <span class="social-card-sub">Por apelido ou e-mail</span>
            </div>
          </button>
        </div>
      </div>
    `;

    document.getElementById('btnCloseSocialSheet')?.addEventListener('click', closeSocialSheet);

    socialSheetContent.querySelectorAll('[data-social-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        activeSocialTab = tabBtn.dataset.socialTab;
        renderSocialTabContent();
      });
    });

    document.getElementById('btnSocialGoAdicionar')?.addEventListener('click', () => {
      activeSocialTab = 'adicionar';
      renderSocialTabContent();
      document.getElementById('socialSearchInput')?.focus();
    });

    const searchInp = document.getElementById('socialSearchInput');
    const dynArea = document.getElementById('socialSearchDynamicArea');
    if (searchInp && dynArea) {
      const wireAddButtons = () => {
        dynArea.querySelectorAll('[data-social-add]').forEach((addBtn) => {
          addBtn.addEventListener('click', () => {
            const targetNick = addBtn.dataset.socialAdd;
            if (!state.socialSentRequests.includes(targetNick)) {
              state.socialSentRequests.push(targetNick);
            }
            dynArea.innerHTML = buildSearchResultsHtml(searchQuery);
            wireAddButtons();
            showNaipeToast(`Pedido de amizade enviado para ${targetNick}!`);
          });
        });
      };
      wireAddButtons();

      searchInp.addEventListener('input', () => {
        searchQuery = searchInp.value;
        dynArea.innerHTML = buildSearchResultsHtml(searchQuery);
        wireAddButtons();
      });
    }

    document.getElementById('btnSocialPrivateTable')?.addEventListener('click', () => {
      openModal(`
        <h3 class="modal-title">Mesa privada</h3>
        <p class="modal-subtitle" style="margin-top:6px;line-height:1.45;">Digite o número da mesa ou a senha enviada pelo seu amigo para entrar.</p>
        <input id="privateRoomCodeInp" class="auth-input" type="text" placeholder="Número ou senha da mesa" style="margin-top:12px;" autocomplete="off" />
        <button type="button" class="btn-primary-cream" id="btnJoinPrivateRoom" style="margin-top:12px;">Entrar na mesa</button>
      `);
      document.getElementById('btnJoinPrivateRoom')?.addEventListener('click', () => {
        const val = document.getElementById('privateRoomCodeInp')?.value.trim();
        if (!val) {
          document.getElementById('privateRoomCodeInp')?.focus();
          return;
        }
        closeModal();
        showNaipeToast(`Buscando mesa privada #${val}...`);
      });
    });

    document.getElementById('btnSocialInviteTable')?.addEventListener('click', () => {
      openModal(`
        <h3 class="modal-title">Convidar para uma mesa</h3>
        <p class="modal-subtitle" style="margin-top:6px;line-height:1.45;">Informe o apelido ou e-mail de quem você quer chamar para jogar.</p>
        <input id="inviteTableTargetInp" class="auth-input" type="text" placeholder="Apelido ou e-mail" style="margin-top:12px;" autocomplete="off" />
        <button type="button" class="btn-primary-cream" id="btnSendTableInvite" style="margin-top:12px;">Enviar convite</button>
      `);
      document.getElementById('btnSendTableInvite')?.addEventListener('click', () => {
        const val = document.getElementById('inviteTableTargetInp')?.value.trim();
        if (!val) {
          document.getElementById('inviteTableTargetInp')?.focus();
          return;
        }
        closeModal();
        showNaipeToast(`Convite de mesa enviado para ${val}!`);
      });
    });
  }

  renderSocialTabContent();
}

document.getElementById('btnOpenLogin')?.addEventListener('click', () => openAuthModal('login'));
document.getElementById('btnOpenRegister')?.addEventListener('click', () => openAuthModal('register'));
document.getElementById('userWalletBar')?.addEventListener('click', () => openDepositDrawer());
document.getElementById('partyUserInitialBtn')?.addEventListener('click', () => switchTab('perfil'));
document.getElementById('partyInviteBtn')?.addEventListener('click', () => openSocialSheet('amigos'));

socialSheetOverlay?.addEventListener('click', (e) => {
  if (e.target === socialSheetOverlay) closeSocialSheet();
});

depositDrawerBackdrop?.addEventListener('click', (e) => {
  if (e.target === depositDrawerBackdrop) closeDepositDrawer();
});

withdrawDrawerBackdrop?.addEventListener('click', (e) => {
  if (e.target === withdrawDrawerBackdrop) closeWithdrawDrawer();
});

dominoSheetBackdrop?.addEventListener('click', (e) => {
  if (e.target === dominoSheetBackdrop) closeDominoSheet();
});

document.getElementById('btnCloseModal')?.addEventListener('click', closeModal);
modalBackdrop?.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

// Footer navigation & info modals
document.getElementById('siteFooter')?.addEventListener('click', (e) => {
  const target = e.target.closest('[data-footer-action]');
  if (!target) return;
  e.preventDefault();
  const action = target.dataset.footerAction;

  if (action === 'mesas') {
    state.activeFilter = 'all';
    document.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.filter === 'all');
    });
    switchTab('jogar');
    renderGames();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (action.startsWith('tab-')) {
    switchTab(action.replace('tab-', ''));
    return;
  }

  if (action === 'carteira') {
    if (!state.user) openAuthModal('login');
    else switchTab('carteira');
    return;
  }

  if (action === 'partidas') {
    if (!state.user) openAuthModal('login');
    else switchTab('partidas');
    return;
  }

  if (action === 'preferencias') {
    if (!state.user) openAuthModal('login');
    else switchTab('preferencias');
    return;
  }

  const infoDialogs = {
    'regras-truco': {
      title: 'Regras do Truco',
      sub: 'Truco Paulista (manilha variável pelo vira) e Truco Mineiro (manilhas fixas: Zap, 7♥, Espadilha e 7♦). Vence quem alcançar 12 tentos primeiro.'
    },
    'regras-cacheta': {
      title: 'Regras da Cacheta',
      sub: 'Forme trincas do mesmo valor (naipes diferentes) ou sequências do mesmo naipe com 9 cartas + curinga virado. Batida limpa garante vitória da rodada!'
    },
    carteira: {
      title: 'Carteira Naipe',
      sub: 'Depósitos e saques instantâneos via PIX 24h por dia. Entre ou crie sua conta para acessar sua carteira.'
    },
    partidas: {
      title: 'Histórico de Partidas',
      sub: 'Consulte todas as mãos jogadas, replays auditáveis e resultados líquidos das suas mesas.'
    },
    preferencias: {
      title: 'Preferências',
      sub: 'Sons de mesa, vibração no pedido de Truco e confirmação rápida de apostas ativados por padrão.'
    },
    termos: {
      title: 'Termos de Uso',
      sub: 'Plataforma de jogos de habilidade entre usuários maiores de 18 anos. É proibido o uso de múltiplas contas ou conluio em mesas.'
    },
    privacidade: {
      title: 'Política de Privacidade',
      sub: 'Seus dados pessoais e transações PIX são protegidos por criptografia de ponta a ponta em conformidade com a LGPD.'
    },
    instagram: {
      title: 'Instagram @naipe',
      sub: 'Siga a Naipe nas redes sociais para acompanhar torneios exclusivos, rankings semanais e novidades!'
    },
    'app-breve': {
      title: 'Aplicativo Naipe',
      sub: 'Nossos aplicativos nativos para iOS (App Store) e Android (Google Play) estarão disponíveis em breve! Enquanto isso, jogue direto pelo navegador.'
    }
  };

  const info = infoDialogs[action];
  if (info) {
    openModal(`
      <h3 class="modal-title">${info.title}</h3>
      <p class="modal-subtitle" style="line-height:1.5;margin-top:8px;">${info.sub}</p>
      <button type="button" class="btn-primary-cream" id="btnCloseInfoModal">Entendi</button>
    `);
    document.getElementById('btnCloseInfoModal')?.addEventListener('click', closeModal);
  }
});

window.addEventListener('resize', updateStickyOffset);
if (window.ResizeObserver && topStickyZone) {
  new ResizeObserver(updateStickyOffset).observe(topStickyZone);
}

// Initial boot
renderGames();
updateStickyOffset();
bootBackendSync();

// ==================== LIVE PLAYER JOINS & LEAVES SIMULATION ====================
function stepTicketCount(current, base, amount) {
  // High-stakes tables (500..2K) fluctuate gently (0..6); mid-stakes (50..200) by -2..+2; popular tables (0.25..25) by -3..+4
  let minBound = 0;
  let maxBound = Math.max(4, Math.round(base * 1.65) + 4);
  let maxStep = 2;

  if (amount <= 25) {
    minBound = Math.max(2, Math.floor(base * 0.55));
    maxBound = Math.max(12, Math.round(base * 1.6) + 6);
    maxStep = 3;
  } else if (amount <= 200) {
    minBound = Math.max(0, Math.floor(base * 0.45));
    maxBound = Math.max(5, Math.round(base * 1.6) + 3);
    maxStep = 2;
  } else {
    minBound = 0;
    maxBound = Math.max(3, base + 3);
    maxStep = 1;
  }

  // Mean-reverting random walk: some players enter (+), others pair up into matches & leave (-)
  const pullToBase = base - current;
  const bias = pullToBase > 3 ? 0.62 : (pullToBase < -3 ? 0.38 : 0.5);
  const goingUp = Math.random() < bias;
  const magnitude = Math.floor(1 + Math.random() * maxStep);
  // Occasionally 2 players pair into a 1v1 match (-2) or 1 new player enters queue (+1)
  const delta = goingUp ? magnitude : -magnitude;
  return Math.min(maxBound, Math.max(minBound, current + delta));
}

function runLivePlayersCycle() {
  // 1) Fluctuate 4 to 8 random tickets across all games & update visible DOM pills smoothly without full re-render
  const allRefs = [];
  GAMES_DATA.forEach((game) => {
    game.tickets.forEach((ticket, idx) => {
      allRefs.push({ game, ticket, idx });
    });
  });

  const changesCount = 5 + Math.floor(Math.random() * 5); // 5..9 tickets change per tick
  for (let i = 0; i < changesCount; i++) {
    const pick = allRefs[Math.floor(Math.random() * allRefs.length)];
    if (!pick) continue;
    const { game, ticket, idx } = pick;

    const oldSolo = ticket.soloPlayers;
    const oldArena = ticket.arenaPlayers;

    ticket.soloPlayers = stepTicketCount(ticket.soloPlayers, ticket.baseSolo, ticket.amount);
    if (typeof ticket.arenaPlayers === 'number') {
      ticket.arenaPlayers = stepTicketCount(ticket.arenaPlayers, ticket.baseArena, ticket.amount);
    }

    const isArenaActive = game.hasModes && game.activeMode === 'arena';
    const prevShown = isArenaActive && typeof oldArena === 'number' ? oldArena : oldSolo;
    const nextShown = isArenaActive && typeof ticket.arenaPlayers === 'number' ? ticket.arenaPlayers : ticket.soloPlayers;

    if (prevShown !== nextShown && state.activeTab === 'jogar') {
      const cardEl = sectionsContainer?.querySelector(
        `.ticket-card[data-game-id="${game.id}"][data-ticket-idx="${idx}"]`
      );
      const countEl = cardEl?.querySelector('.ticket-players-count');
      if (countEl) {
        countEl.classList.remove('count-up', 'count-down');
        void countEl.offsetWidth;
        countEl.textContent = String(nextShown);
        countEl.classList.add(nextShown > prevShown ? 'count-up' : 'count-down');
      }
    }
  }

  // 2) Gently fluctuate the global "X.XXX jogadores online" counter as players enter & leave the platform
  const globalDelta = Math.floor(Math.random() * 15) - 7; // -7..+7
  state.globalOnlinePlayers = Math.min(3450, Math.max(2820, state.globalOnlinePlayers + globalDelta));
  const formattedOnline = state.globalOnlinePlayers.toLocaleString('pt-BR');
  document.querySelectorAll('.online-players-label strong').forEach((el) => {
    el.textContent = formattedOnline;
  });

  // Schedule next organic update with natural jitter (1.4s to 2.6s)
  const nextDelay = 1400 + Math.floor(Math.random() * 1200);
  setTimeout(runLivePlayersCycle, nextDelay);
}

setTimeout(runLivePlayersCycle, 1500);
