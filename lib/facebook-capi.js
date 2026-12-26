const crypto = require('crypto');
const { sha256Hex } = require('./auth');

/**
 * Envia evento Server-Side para a Facebook Conversions API (Graph API v19.0)
 * com deduplicação via `event_id` entre Browser Pixel (fbq) e Servidor!
 */
async function sendFacebookCapiEvent({
  settings,
  eventName,
  eventId,
  user = null,
  value = null,
  currency = 'BRL',
  sourceUrl = '',
  clientIp = '',
  userAgent = '',
  fbp = '',
  fbc = '',
  customData = {},
  forceSend = false
}) {
  const pixelId = (settings?.fb_pixel_id || '').trim();
  const accessToken = (settings?.fb_access_token || '').trim();
  const testEventCode = (settings?.fb_test_event_code || '').trim();
  const enabledMap = settings?.fb_events_enabled || {};

  const finalEventId = eventId || `evt_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;

  if (!forceSend && enabledMap[eventName] === false) {
    return {
      sent: false,
      skippedReason: 'event_disabled',
      eventId: finalEventId,
      status: null,
      response: { note: `Evento ${eventName} desativado nas configurações.` }
    };
  }

  if (!pixelId || !accessToken) {
    return {
      sent: false,
      skippedReason: 'missing_credentials',
      eventId: finalEventId,
      status: null,
      response: {
        note: pixelId
          ? 'Apenas Browser Pixel ativo (Token CAPI não preenchido).'
          : 'Pixel ID e Token CAPI ainda não configurados no Painel Admin.'
      }
    };
  }

  const userData = {
    client_ip_address: clientIp || undefined,
    client_user_agent: userAgent || undefined
  };

  if (user?.email) userData.em = [sha256Hex(user.email)];
  if (user?.phone) {
    const cleanPhone = String(user.phone).replace(/\D/g, '');
    if (cleanPhone) {
      const e164 = cleanPhone.startsWith('55') ? cleanPhone : `55${cleanPhone}`;
      userData.ph = [sha256Hex(e164)];
    }
  }
  if (user?.name) {
    const firstName = String(user.name).trim().split(/\s+/)[0];
    if (firstName) userData.fn = [sha256Hex(firstName)];
  }
  if (user?.id) userData.external_id = [sha256Hex(user.id)];
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;

  const eventPayload = {
    event_name: eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: finalEventId,
    action_source: 'website',
    event_source_url: sourceUrl || 'https://naipe.vercel.app/',
    user_data: userData,
    custom_data: {
      ...customData,
      ...(typeof value === 'number' && !Number.isNaN(value)
        ? { currency: currency || 'BRL', value: Number(value.toFixed(2)) }
        : {})
    }
  };

  const graphBody = {
    data: [eventPayload]
  };
  if (testEventCode) {
    graphBody.test_event_code = testEventCode;
  }

  const endpoint = `https://graph.facebook.com/v19.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(accessToken)}`;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(graphBody)
    });
    const json = await res.json().catch(() => ({}));
    return {
      sent: res.ok,
      eventId: finalEventId,
      status: res.status,
      response: json
    };
  } catch (err) {
    return {
      sent: false,
      eventId: finalEventId,
      status: 500,
      response: { error: err.message || 'Falha de rede ao conectar na Graph API da Meta' }
    };
  }
}

module.exports = {
  sendFacebookCapiEvent
};
