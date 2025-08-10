const { createToken } = require('../../lib/auth');

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { email, password } = req.body || {};

  const TEST_EMAIL = process.env.TEST_USER_EMAIL;
  const TEST_PASS = process.env.TEST_USER_PASSWORD;
  const AUTH_SECRET = process.env.AUTH_SECRET;

  if (!TEST_EMAIL || !TEST_PASS || !AUTH_SECRET) {
    return res.status(500).json({ error: 'Server not configured (set env variables).' });
  }

  if (email === TEST_EMAIL && password === TEST_PASS) {
    const token = createToken({ email }, AUTH_SECRET, 24 * 60 * 60);
    const cookieParts = [
      `session=${token}`,
      'Path=/',
      'HttpOnly',
      'SameSite=Lax',
      'Max-Age=86400'
    ];
    if (process.env.NODE_ENV === 'production') cookieParts.push('Secure');
    res.setHeader('Set-Cookie', cookieParts.join('; '));
    return res.status(200).json({ ok: true });
  } else {
    return res.status(401).json({ error: 'Credenciais inválidas' });
  }
}