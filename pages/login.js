import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setErr('');
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (res.ok) {
      router.push('/marketplaces');
    } else {
      const data = await res.json();
      setErr(data?.error || 'Erro ao logar');
    }
  }

  return (
    <div style={{ maxWidth: 480, margin: '60px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Login - Ambiente de Teste (Shopee)</h1>
      <form onSubmit={handleSubmit}>
        <label>
          E-mail
          <input value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: 8, margin: '6px 0' }} />
        </label>
        <label>
          Senha
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: 8, margin: '6px 0' }} />
        </label>
        <button type="submit" style={{ padding: '8px 14px', marginTop: 10 }}>Entrar</button>
        {err && <p style={{ color: 'red' }}>{err}</p>}
      </form>

      <hr />
      <p><strong>Observação para auditor:</strong> use as credenciais informadas no painel da Shopee para logar.</p>
    </div>
  );
}