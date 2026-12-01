const BASE = 'https://app.hockeyweerelt.nl';
const path = '/matches/2196621';
const uuid = crypto.randomUUID();

const deviceResponse = await fetch(`${BASE}/device/register`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
  body: JSON.stringify({ uuid, os: 'Web' }),
});
if (!deviceResponse.ok) throw new Error(`Device registration failed: ${deviceResponse.status}`);
const { token } = await deviceResponse.json();

const timestamp = Math.floor(Date.now() / 1000).toString();
const sanitizedPath = path.replace(/[^a-zA-Z0-9\-/]+/g, '');
const reversedUuid = uuid.split('').reverse().join('');
const signature = await crypto.subtle.digest(
  'SHA-1',
  new TextEncoder().encode(`${timestamp}${sanitizedPath}${reversedUuid}`),
);
const signatureHex = Array.from(new Uint8Array(signature), byte =>
  byte.toString(16).padStart(2, '0'),
).join('');

const response = await fetch(`${BASE}${path}`, {
  headers: {
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    'X-HAPI-Authorization': token,
    'X-HAPI-Timestamp': timestamp,
    'X-HAPI-Signature': signatureHex,
    'X-HAPI-Version': '7',
  },
});
if (!response.ok) throw new Error(`Match request failed: ${response.status}`);
console.log(await response.text());
