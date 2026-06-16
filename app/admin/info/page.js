'use client';
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { INFO_DEFAULTS } from '@/lib/demoData';

const TABS = [
  { key: 'companyPolicy', label: 'Company Policy', type: 'text' },
  { key: 'returnRefundPolicy', label: 'Return & Refund', type: 'text' },
  { key: 'shopLocation', label: 'Shop Location', type: 'location' },
  { key: 'termsAndConditions', label: 'Terms & Conditions', type: 'text' },
  { key: 'contactUs', label: 'Contact Us', type: 'contact' },
];

export default function AdminInfo() {
  const [tab, setTab] = useState('companyPolicy');
  const [data, setData] = useState(INFO_DEFAULTS);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    (async () => {
      const next = { ...INFO_DEFAULTS };
      for (const t of TABS) {
        try { const s = await getDoc(doc(db, 'infoPages', t.key)); if (s.exists()) next[t.key] = { ...next[t.key], ...s.data() }; } catch (e) { /* ignore */ }
      }
      setData(next);
    })();
  }, []);

  const cur = TABS.find((t) => t.key === tab);
  const upd = (k, v) => setData({ ...data, [tab]: { ...data[tab], [k]: v } });
  const save = async () => { try { await setDoc(doc(db, 'infoPages', tab), data[tab], { merge: true }); setMsg('Saved! Live on site now.'); } catch (e) { setMsg('Error saving.'); } };

  return (
    <div>
      <h1 className="font-display" style={{ fontSize: 34, fontWeight: 300, color: '#1a1a1a', marginBottom: 16 }}>Info Pages</h1>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {TABS.map((t) => (
          <button key={t.key} onClick={() => { setTab(t.key); setMsg(''); }} className="font-body" style={{ fontSize: 12, padding: '8px 14px', borderRadius: 20, border: tab === t.key ? '1px solid #ff6eb4' : '1px solid #e8e8e8', color: tab === t.key ? '#ff6eb4' : '#666', background: tab === t.key ? '#fdf0f6' : '#fff', cursor: 'pointer' }}>{t.label}</button>
        ))}
      </div>
      {msg && <p className="font-body" style={{ fontSize: 13, color: msg.includes('Error') ? '#ef4444' : '#4caf50', marginBottom: 12 }}>{msg}</p>}
      <div style={{ maxWidth: 700 }}>
        {cur.type === 'text' && <textarea value={data[tab]?.content || ''} onChange={(e) => upd('content', e.target.value)} rows={12} style={ta} className="font-body" />}
        {cur.type === 'contact' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input value={data.contactUs?.phone || ''} onChange={(e) => upd('phone', e.target.value)} placeholder="Phone" style={inp} className="font-body" />
            <input value={data.contactUs?.whatsapp || ''} onChange={(e) => upd('whatsapp', e.target.value)} placeholder="WhatsApp URL" style={inp} className="font-body" />
            <input value={data.contactUs?.email || ''} onChange={(e) => upd('email', e.target.value)} placeholder="Email" style={inp} className="font-body" />
          </div>
        )}
        {cur.type === 'location' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <textarea value={data.shopLocation?.addressText || ''} onChange={(e) => upd('addressText', e.target.value)} placeholder="Address" rows={3} style={ta} className="font-body" />
            <input value={data.shopLocation?.workingHours || ''} onChange={(e) => upd('workingHours', e.target.value)} placeholder="Working hours" style={inp} className="font-body" />
            <input value={data.shopLocation?.mapEmbedUrl || ''} onChange={(e) => upd('mapEmbedUrl', e.target.value)} placeholder="Google Maps embed src URL" style={inp} className="font-body" />
          </div>
        )}
        <button onClick={save} className="font-body" style={{ marginTop: 16, background: '#ff6eb4', color: '#fff', border: 'none', borderRadius: 6, padding: '12px 24px', fontSize: 13, cursor: 'pointer' }}>Save</button>
      </div>
    </div>
  );
}
const inp = { width: '100%', height: 42, border: '1px solid #e0e0e0', borderRadius: 6, padding: '0 12px', fontSize: 13, outline: 'none' };
const ta = { width: '100%', border: '1px solid #e0e0e0', borderRadius: 6, padding: 12, fontSize: 13, outline: 'none', lineHeight: 1.7 };
