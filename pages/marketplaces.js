const { verifyToken } = require('../lib/auth');

export async function getServerSideProps(context) {
  const cookie = context.req.headers.cookie || '';
  const match = cookie.split(';').map(s => s.trim()).find(c => c.startsWith('session='));
  const token = match ? match.split('=')[1] : null;
  const AUTH_SECRET = process.env.AUTH_SECRET;

  if (!token || !AUTH_SECRET) {
    return { redirect: { destination: '/login', permanent: false } };
  }

  const payload = verifyToken(token, AUTH_SECRET);
  if (!payload) {
    return { redirect: { destination: '/login', permanent: false } };
  }

  return { props: { userEmail: payload.email } };
}

export default function Marketplaces({ userEmail }) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: 24 }}>
      <h1>Painel de Integração (Ambiente de Teste)</h1>
      <p>Usuário de auditor: <strong>{userEmail}</strong></p>

      <section style={{ marginTop: 20 }}>
        <h2>Fluxos para auditoria</h2>
        <ul>
          <li>Botão: <strong>Conectar/Autorizar Shopee</strong> (futuro OAuth)</li>
          <li>Visualizar pedidos sincronizados (mock)</li>
          <li>Forçar envio de webhooks ou testar endpoints</li>
        </ul>
      </section>

      <p style={{ marginTop: 20 }}>
        <a href="/api/logout">Sair</a>
      </p>
    </div>
  );
}