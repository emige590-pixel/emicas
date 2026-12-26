const crypto = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET || 'naipe-super-secret-jwt-key-2026-vercel-supabase';

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8');
  return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function base64UrlDecode(str) {
  let pad = str.replace(/-/g, '+').replace(/_/g, '/');
  while (pad.length % 4 !== 0) pad += '=';
  return Buffer.from(pad, 'base64').toString('utf8');
}

function signToken(payload, expiresInSec = 60 * 60 * 24 * 7) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const body = { ...payload, iat: now, exp: now + expiresInSec };
  const p1 = base64UrlEncode(JSON.stringify(header));
  const p2 = base64UrlEncode(JSON.stringify(body));
  const sig = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${p1}.${p2}`)
    .digest();
  return `${p1}.${p2}.${base64UrlEncode(sig)}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [p1, p2, sig] = parts;
  const expected = base64UrlEncode(
    crypto.createHmac('sha256', JWT_SECRET).update(`${p1}.${p2}`).digest()
  );
  if (sig !== expected) return null;
  try {
    const payload = JSON.parse(base64UrlDecode(p2));
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

function hashPasswordLocal(plain) {
  return crypto.createHash('sha256').update(`naipe_salt:${plain}`).digest('hex');
}

function sha256Hex(value) {
  if (!value) return '';
  return crypto.createHash('sha256').update(String(value).trim().toLowerCase()).digest('hex');
}

function extractBearerToken(req) {
  const auth = req.headers['authorization'] || req.headers['Authorization'] || '';
  if (typeof auth === 'string' && auth.startsWith('Bearer ')) {
    return auth.slice(7).trim();
  }
  return '';
}

function getClientIp(req) {
  const xf = req.headers['x-forwarded-for'];
  if (typeof xf === 'string' && xf.length > 0) {
    return xf.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || '127.0.0.1';
}

module.exports = {
  signToken,
  verifyToken,
  hashPasswordLocal,
  sha256Hex,
  extractBearerToken,
  getClientIp
};
