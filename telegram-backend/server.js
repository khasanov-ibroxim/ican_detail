const http = require('node:http');

const PORT = Number(process.env.PORT || 3001);
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '';

const requests = new Map();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 16 * 1024;

function send(res, status, payload, origin) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...(origin ? {
      'Access-Control-Allow-Origin': origin,
      'Vary': 'Origin',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    } : {})
  });
  res.end(JSON.stringify(payload));
}

function clean(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin || '';
  const allowedOrigin = ALLOWED_ORIGIN && origin === ALLOWED_ORIGIN ? origin : '';

  if (req.method === 'OPTIONS') {
    if (!allowedOrigin) return send(res, 403, { error: 'Origin not allowed' });
    res.writeHead(204, {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin'
    });
    return res.end();
  }

  if (req.url !== '/contact' || req.method !== 'POST') {
    return send(res, 404, { error: 'Not found' }, allowedOrigin);
  }
  if (!allowedOrigin) return send(res, 403, { error: 'Origin not allowed' });
  if (!BOT_TOKEN || !CHAT_ID) {
    return send(res, 503, { error: 'Telegram integration is not configured' }, allowedOrigin);
  }

  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const previous = requests.get(ip);
  if (previous && now - previous.startedAt < WINDOW_MS && previous.count >= MAX_REQUESTS) {
    return send(res, 429, { error: 'Too many requests' }, allowedOrigin);
  }
  requests.set(ip, !previous || now - previous.startedAt >= WINDOW_MS
    ? { startedAt: now, count: 1 }
    : { ...previous, count: previous.count + 1 });

  let rawBody = '';
  try {
    for await (const chunk of req) {
      rawBody += chunk;
      if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
        return send(res, 413, { error: 'Request too large' }, allowedOrigin);
      }
    }

    const body = JSON.parse(rawBody || '{}');
    const name = clean(body.name, 120);
    const phone = clean(body.phone, 60);
    const company = clean(body.company, 160);
    const location = clean(body.location, 200);
    const message = clean(body.message, 2000);
    const product = clean(body.product, 300);

    if (!name || !phone) {
      return send(res, 400, { error: 'Name and phone are required' }, allowedOrigin);
    }

    const lines = [
      '🆕 Yangi murojaat — ICAN DETAIL',
      '',
      'Ism: ' + name,
      'Telefon: ' + phone,
      'Kompaniya / do‘kon: ' + (company || '—'),
      'Manzil / joylashuv: ' + (location || '—'),
      'Mahsulot: ' + (product || '—'),
      'Xabar: ' + (message || '—')
    ];

    const telegramResponse = await fetch('https://api.telegram.org/bot' + BOT_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: lines.join('\n') })
    });
    const telegramResult = await telegramResponse.json();

    if (!telegramResponse.ok || !telegramResult.ok) {
      console.error('Telegram sendMessage failed:', telegramResult.description || telegramResponse.status);
      return send(res, 502, { error: 'Telegram delivery failed' }, allowedOrigin);
    }

    return send(res, 200, { ok: true }, allowedOrigin);
  } catch (error) {
    console.error('Contact request failed:', error.message);
    return send(res, 400, { error: 'Invalid request' }, allowedOrigin);
  }
});

server.listen(PORT, () => {
  console.log('ICAN Telegram contact API listening on port ' + PORT);
});
