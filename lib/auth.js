const crypto = require('crypto');

function base64urlEncode(str) {
  return Buffer.from(str).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function base64urlDecode(b64u) {
  let b = b64u.replace(/-/g,'+').replace(/_/g,'/');
  while (b.length % 4) b += '=';
  return Buffer.from(b, 'base64').toString();
}
function sign(payloadStr, secret) {
  return crypto.createHmac('sha256', secret).update(payloadStr).digest('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}

function createToken(obj, secret, expiresInSec = 24 * 60 * 60) {
  const payload = { ...obj, exp: Math.floor(Date.now() / 1000) + expiresInSec };
  const payloadStr = JSON.stringify(payload);
  const b = base64urlEncode(payloadStr);
  const sig = sign(payloadStr, secret);
  return `${b}.${sig}`;
}

function verifyToken(token, secret) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  let payloadStr;
  try { payloadStr = base64urlDecode(parts[0]); } catch (e) { return null; }
  const expectedSig = sign(payloadStr, secret);
  if (expectedSig !== parts[1]) return null;
  try {
    const payload = JSON.parse(payloadStr);
    if (payload.exp && Date.now() / 1000 > payload.exp) return null;
    return payload;
  } catch (e) {
    return null;
  }
}

module.exports = { createToken, verifyToken };