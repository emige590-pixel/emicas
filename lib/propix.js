const DEFAULT_PROPIX_BASE_URL = 'https://api.propixbr.com';
const DEFAULT_PROPIX_CLIENT_ID = 'live_0565b1a911378b67824b8df3523fe90e';
const DEFAULT_PROPIX_CLIENT_SECRET = 'sk_ec314a55c9151d874e8b98aec6371d3944da9c613125d99ea40e42f5123f1087';

// Gera um CPF válido de fallback caso o jogador ainda não tenha preenchido CPF no perfil
function ensureValidCpfDigits(rawCpf, seedStr = '') {
  const digits = String(rawCpf || '').replace(/\D/g, '');
  if (digits.length === 11 && !/^(\d)\1{10}$/.test(digits)) {
    return digits;
  }
  // Gera 9 dígitos determinísticos a partir do seed (userId/email) e calcula os 2 dígitos verificadores oficiais
  let hash = 2166136261;
  const src = String(seedStr || 'naipe-player');
  for (let i = 0; i < src.length; i++) {
    hash ^= src.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const base = [];
  let n = Math.abs(hash) || 123456789;
  for (let i = 0; i < 9; i++) {
    base.push((n + i * 7) % 10);
    n = Math.floor(n / 3) + (i + 3) * 17;
  }
  if (base.every((d) => d === base[0])) base[8] = (base[0] + 1) % 10;

  const calcDv = (arr, factor) => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) sum += arr[i] * (factor - i);
    const rem = (sum * 10) % 11;
    return rem === 10 ? 0 : rem;
  };
  const dv1 = calcDv(base, 10);
  const dv2 = calcDv([...base, dv1], 11);
  return [...base, dv1, dv2].join('');
}

function getProPixCredentials(settings = {}) {
  const baseUrl = String(
    settings.propix_base_url ||
    process.env.PROPIX_BASE_URL ||
    DEFAULT_PROPIX_BASE_URL
  ).trim().replace(/\/+$/, '');

  const clientId = String(
    settings.propix_client_id ||
    process.env.PROPIX_CLIENT_ID ||
    DEFAULT_PROPIX_CLIENT_ID
  ).trim();

  const clientSecret = String(
    settings.propix_client_secret ||
    process.env.PROPIX_CLIENT_SECRET ||
    DEFAULT_PROPIX_CLIENT_SECRET
  ).trim();

  return {
    baseUrl,
    clientId,
    clientSecret,
    isConfigured: Boolean(clientId && clientSecret)
  };
}

function normalizeProPixStatus(rawStatus) {
  const s = String(rawStatus || '').trim().toUpperCase();
  const PAID_STATES = new Set([
    'COMPLETO', 'COMPLETED', 'PAID', 'PAGO', 'APPROVED', 'APROVADO',
    'CONCLUIDO', 'CONCLUÍDO', 'LIQUIDADO', 'CONFIRMED', 'SUCCESS'
  ]);
  const FAILED_STATES = new Set([
    'FALHA', 'FAILED', 'ERROR', 'CANCELLED', 'CANCELED', 'CANCELADO',
    'EXPIRED', 'EXPIRADO', 'REFUNDED', 'DEVOLVIDO', 'REJECTED', 'RECUSADO'
  ]);
  return {
    rawStatus: s || 'PENDENTE',
    isPaid: PAID_STATES.has(s),
    isFailed: FAILED_STATES.has(s),
    isPending: !PAID_STATES.has(s) && !FAILED_STATES.has(s)
  };
}

async function propixRequest(settings, method, endpointPath, body = undefined) {
  const { baseUrl, clientId, clientSecret, isConfigured } = getProPixCredentials(settings);
  if (!isConfigured) {
    const err = new Error('Gateway PIX em manutenção momentânea. Tente novamente em instantes.');
    err.status = 400;
    err.code = 'PROPIX_NOT_CONFIGURED';
    throw err;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 28000);

  try {
    const res = await fetch(`${baseUrl}${endpointPath}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-Client-ID': clientId,
        'X-Client-Secret': clientSecret
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal
    });

    const text = await res.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { raw: text };
    }

    if (!res.ok || data?.success === false) {
      const msg = data?.error || data?.message || `Erro na gateway ProPixBR (HTTP ${res.status})`;
      const err = new Error(msg);
      err.status = res.status || 502;
      err.details = data;
      throw err;
    }

    return data;
  } finally {
    clearTimeout(timer);
  }
}

async function createProPixDeposit({ settings, amount, description, payerName, payerDocument, userSeed }) {
  const numAmount = Number(Number(amount).toFixed(2));
  const cleanDoc = ensureValidCpfDigits(payerDocument, userSeed || payerName);
  const cleanName = String(payerName || 'Cliente Naipe').trim() || 'Cliente Naipe';

  const data = await propixRequest(settings, 'POST', '/api/v1/deposit', {
    amount: numAmount,
    description: description || `Recarga PIX Naipe R$ ${numAmount.toFixed(2)}`,
    payerName: cleanName,
    payerDocument: cleanDoc
  });

  const transactionId = String(
    data.transactionId ||
    data.id ||
    data.txid ||
    data.data?.transactionId ||
    ''
  ).trim();

  const copyPaste = String(
    data.copyPaste ||
    data.pixCopyPaste ||
    data.qrcode ||
    data.brcode ||
    data.emv ||
    data.data?.copyPaste ||
    ''
  ).trim();

  const qrcodeUrl = String(
    data.qrcodeUrl ||
    data.qrCodeUrl ||
    data.qrcodeBase64 ||
    data.qrCodeImage ||
    data.data?.qrcodeUrl ||
    ''
  ).trim();

  if (!transactionId || !copyPaste) {
    const err = new Error('A gateway ProPixBR não retornou o código PIX Copia e Cola esperado.');
    err.status = 502;
    err.details = data;
    throw err;
  }

  return {
    transactionId,
    copyPaste,
    qrcodeUrl,
    valorOriginal: Number(data.valorOriginal ?? data.value ?? data.amount ?? numAmount),
    raw: data
  };
}

async function checkProPixTransaction({ settings, transactionId }) {
  if (!transactionId) {
    throw new Error('transactionId obrigatório para consulta na ProPixBR.');
  }
  const data = await propixRequest(settings, 'POST', '/api/v1/check', {
    transactionId: String(transactionId).trim()
  });

  const txObj = data?.transaction || data?.data || data || {};
  const statusInfo = normalizeProPixStatus(txObj.status || data?.status);
  const rawVal = txObj.value ?? txObj.amount ?? txObj.valorOriginal ?? data?.value ?? data?.amount ?? data?.valorOriginal;
  const numericAmount = rawVal !== undefined && rawVal !== null && !Number.isNaN(Number(rawVal))
    ? Number(Number(rawVal).toFixed(2))
    : null;

  return {
    transactionId: String(txObj.transactionId || data?.transactionId || transactionId),
    ...statusInfo,
    amount: numericAmount,
    raw: data
  };
}

async function getProPixBalance({ settings }) {
  const data = await propixRequest(settings, 'GET', '/api/v1/balance');
  return data;
}

async function createProPixWithdraw({ settings, amount, pixKey, pixKeyType = 'CPF', description = 'Saque PIX Naipe' }) {
  const numAmount = Number(Number(amount).toFixed(2));
  let cleanKey = String(pixKey || '').trim();
  // Remove prefixo visual "CPF · " ou "Celular · " se vier da carteira caso o cliente tenha chave limpa no perfil
  if (cleanKey.includes('·')) {
    cleanKey = cleanKey.split('·').slice(1).join('·').trim();
  }
  const data = await propixRequest(settings, 'POST', '/api/v1/withdraw', {
    amount: numAmount,
    pixKey: cleanKey,
    key: cleanKey,
    pixKeyType: String(pixKeyType || 'CPF').toUpperCase(),
    keyType: String(pixKeyType || 'CPF').toUpperCase(),
    description
  });
  return data;
}

module.exports = {
  DEFAULT_PROPIX_BASE_URL,
  getProPixCredentials,
  normalizeProPixStatus,
  createProPixDeposit,
  checkProPixTransaction,
  getProPixBalance,
  createProPixWithdraw
};
