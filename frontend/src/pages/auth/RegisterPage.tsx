import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Loader2, Lock, Mail, UserRound } from 'lucide-react';
import { registerApi } from '../../api/authApi';
import { useAuth } from '../../context/AuthContext';

export function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (name.trim().length < 2) return setError('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    if (password.length < 8) return setError('Password must contain at least 8 characters.');

    setBusy(true);
    try {
      const result = await registerApi({ name: name.trim(), email: email.trim(), password });
      login(result.token, result.user);
      navigate('/', { replace: true });
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', boxSizing: 'border-box', padding: '13px 14px 13px 42px',
    borderRadius: 10, border: '1px solid rgba(255,255,255,.12)',
    background: '#171a33', color: '#fff', outline: 'none', fontSize: 14,
  };

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: '#090b14', color: '#f1f5f9', fontFamily: 'Inter, sans-serif' }}>
      <section style={{ width: '100%', maxWidth: 430, padding: 36, boxSizing: 'border-box', borderRadius: 20, background: '#111429', border: '1px solid rgba(255,255,255,.1)', boxShadow: '0 24px 70px rgba(0,0,0,.45)' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <img src="/evernest-logo.png" alt="Evernest" style={{ width: 54, height: 54, objectFit: 'contain', background: '#fff', borderRadius: 12, padding: 5 }} />
          <h1 style={{ margin: '18px 0 6px', fontSize: 25 }}>Create your account</h1>
          <p style={{ margin: 0, color: 'rgba(255,255,255,.58)', fontSize: 13 }}>Join your Evernest workspace</p>
        </div>
        {error && <div role="alert" style={{ display: 'flex', gap: 8, padding: 12, marginBottom: 18, borderRadius: 9, background: 'rgba(239,68,68,.12)', color: '#f87171', fontSize: 13 }}><AlertCircle size={16} />{error}</div>}
        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', marginBottom: 7, fontSize: 12, color: '#cbd5e1' }}>Full name</label>
          <div style={{ position: 'relative', marginBottom: 17 }}><UserRound size={16} style={{ position: 'absolute', left: 14, top: 14, color: '#94a3b8' }} /><input required minLength={2} autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" style={inputStyle} /></div>
          <label style={{ display: 'block', marginBottom: 7, fontSize: 12, color: '#cbd5e1' }}>Email address</label>
          <div style={{ position: 'relative', marginBottom: 17 }}><Mail size={16} style={{ position: 'absolute', left: 14, top: 14, color: '#94a3b8' }} /><input required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" style={inputStyle} /></div>
          <label style={{ display: 'block', marginBottom: 7, fontSize: 12, color: '#cbd5e1' }}>Password</label>
          <div style={{ position: 'relative', marginBottom: 22 }}><Lock size={16} style={{ position: 'absolute', left: 14, top: 14, color: '#94a3b8' }} /><input required minLength={8} type="password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" style={inputStyle} /></div>
          <button disabled={busy} type="submit" style={{ width: '100%', border: 0, borderRadius: 10, padding: 13, background: '#6366f1', color: '#fff', fontWeight: 700, cursor: busy ? 'wait' : 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
            {busy ? <><Loader2 size={17} /> Creating account...</> : 'Create account'}
          </button>
        </form>
        <p style={{ margin: '22px 0 0', textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,.6)' }}>Already have an account? <Link to="/login" style={{ color: '#a5b4fc', fontWeight: 600 }}>Sign in</Link></p>
      </section>
    </main>
  );
}
