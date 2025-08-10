export default function handler(req, res) {
  res.setHeader('Set-Cookie', `session=; Path=/; HttpOnly; Max-Age=0; SameSite=Lax${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`);
  return res.status(200).json({ ok: true });
}