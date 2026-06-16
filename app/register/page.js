'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import SubmitButton from '@/components/SubmitButton';
import { useAuth } from '@/lib/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ businessName: '', ownerName: '', phone: '', gstin: '', city: '', address: '', email: '', password: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handle = async () => {
    setError('');
    if (!form.email || !form.password || !form.businessName) { setError('Please fill business name, email and password.'); throw new Error('validation'); }
    try {
      await register(form);
      router.push('/');
    } catch (e) {
      setError(e?.code === 'auth/email-already-in-use' ? 'This email is already registered.' : 'Registration failed. Try again.');
      throw e;
    }
  };

  return (
    <SiteShell>
      <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', background: '#faf9f7' }}>
        <div style={{ width: '100%', maxWidth: 520, background: '#fff', padding: 40, boxShadow: '0 4px 24px rgba(255,110,180,0.12)', borderRadius: 8 }}>
          <h1 className="font-display" style={{ fontSize: 30, fontWeight: 300, color: '#1a1a1a', textAlign: 'center' }}>Become a Retail Partner</h1>
          <p className="font-body" style={{ fontSize: 12, color: '#999', textAlign: 'center', marginTop: 4 }}>Register free to unlock wholesale prices &amp; place inquiries</p>
          {error && <p className="font-body" style={{ color: '#ef4444', fontSize: 12, marginTop: 16, textAlign: 'center' }}>{error}</p>}
          <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <input value={form.businessName} onChange={set('businessName')} placeholder="Business Name" className="font-body" style={inp} />
            <input value={form.ownerName} onChange={set('ownerName')} placeholder="Owner Name" className="font-body" style={inp} />
            <input value={form.phone} onChange={set('phone')} placeholder="Phone" className="font-body" style={inp} />
            <input value={form.gstin} onChange={set('gstin')} placeholder="GSTIN" className="font-body" style={inp} />
            <input value={form.city} onChange={set('city')} placeholder="City" className="font-body" style={inp} />
            <input value={form.address} onChange={set('address')} placeholder="Address" className="font-body" style={inp} />
            <input value={form.email} onChange={set('email')} type="email" placeholder="Email" className="font-body" style={{ ...inp, gridColumn: '1 / span 2' }} />
            <input value={form.password} onChange={set('password')} type="password" placeholder="Password" className="font-body" style={{ ...inp, gridColumn: '1 / span 2' }} />
          </div>
          <div style={{ marginTop: 18 }}>
            <SubmitButton onClick={handle} className="w-full" baseColor="#ff6eb4"><span style={{ display: 'inline-block', padding: '14px 0', width: '100%' }}>Create Account</span></SubmitButton>
          </div>
          <p className="font-body" style={{ fontSize: 12, color: '#777', textAlign: 'center', marginTop: 20 }}>Already a partner? <Link href="/login" style={{ color: '#ff6eb4' }}>Sign in</Link></p>
        </div>
      </div>
    </SiteShell>
  );
}

const inp = { height: 48, border: '1px solid #e0e0e0', borderRadius: 6, padding: '0 14px', fontSize: 14, outline: 'none' };
