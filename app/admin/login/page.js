'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';

export default function AdminLogin() {
  const { adminLogin } = useAuth();
  const router = useRouter();
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handle = async (e) => {
    e.preventDefault();
    setError(''); setBusy(true);
    try {
      const result = await Promise.race([
        adminLogin(id.trim(), pw),
        new Promise((_, rej) => setTimeout(() => rej({ code: 'timeout' }), 15000)),
      ]);
      if (result?.profile?.role === 'admin') router.replace('/admin');
      else setError('Access denied.');
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/configuration-not-found' || code === 'auth/operation-not-allowed') {
        setError('Firebase Authentication is not enabled. Enable Email/Password sign-in in the Firebase Console.');
      } else if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
        setError('Incorrect password.');
      } else if (code === 'timeout') {
        setError('Request timed out. Check that Firebase Authentication (Email/Password) is enabled.');
      } else {
        setError('Login failed. Please verify Firebase Auth is enabled and try again.');
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#faf9f7', padding: 20 }}>
      <form onSubmit={handle} style={{ width: '100%', maxWidth: 420, background: '#fff', padding: 40, boxShadow: '0 4px 24px rgba(255,110,180,0.12)', borderRadius: 8 }}>
        <div className="font-display" style={{ fontSize: 28, textAlign: 'center', color: '#1a1a1a', letterSpacing: '0.15em' }}>SEERIAL APPAREL</div>
        <div className="font-body" style={{ fontSize: 12, textAlign: 'center', color: '#999', marginTop: 4 }}>Admin Portal</div>
        {error && <p className="font-body" style={{ color: '#ef4444', fontSize: 12, textAlign: 'center', marginTop: 16 }}>{error}</p>}
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Phone or Email" className="font-body" style={inp} />
          <input value={pw} onChange={(e) => setPw(e.target.value)} type="password" placeholder="Password" className="font-body" style={inp} />
          <button type="submit" disabled={busy} className="font-body" style={{ height: 48, background: '#ff6eb4', color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, letterSpacing: '0.1em', cursor: 'pointer', opacity: busy ? 0.6 : 1 }}>{busy ? 'Signing in…' : 'Sign In'}</button>
        </div>
      </form>
    </div>
  );
}

const inp = { height: 48, border: '1px solid #e0e0e0', borderRadius: 6, padding: '0 14px', fontSize: 14, outline: 'none' };
