'use client';

import { useState } from 'react';
import SiteShell from '@/components/SiteShell';
import { useInfo } from '@/lib/useData';
import { INSTAGRAM_URL } from '@/lib/format';

const TABS = [
  { key: 'companyPolicy', label: 'Company Policy' },
  { key: 'returnRefundPolicy', label: 'Return & Refund' },
  { key: 'shopLocation', label: 'Shop Location' },
  { key: 'termsAndConditions', label: 'Terms & Conditions' },
  { key: 'contactUs', label: 'Contact Us' },
];

export default function InfoPage() {
  const info = useInfo();
  const [tab, setTab] = useState('companyPolicy');

  const render = () => {
    if (tab === 'contactUs') {
      const c = info.contactUs || {};
      return (
        <div id="contact" className="font-body" style={{ fontSize: 14, color: '#555', lineHeight: 2 }}>
          <p>Phone: <a href="https://wa.me/919987504050" target="_blank" rel="noreferrer" style={{ color: '#ff6eb4' }}>{c.phone}</a></p>
          <p>WhatsApp: <a href={c.whatsapp} target="_blank" rel="noreferrer" style={{ color: '#ff6eb4' }}>{c.whatsapp}</a></p>
          <p>Email: <a href={`mailto:${c.email}`} style={{ color: '#ff6eb4' }}>{c.email}</a></p>
          <p>Instagram: <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" style={{ color: '#ff6eb4' }}>@seerial_apparel</a></p>
        </div>
      );
    }
    if (tab === 'shopLocation') {
      const s = info.shopLocation || {};
      return (
        <div className="font-body" style={{ fontSize: 14, color: '#555', lineHeight: 1.9 }}>
          <p>{s.addressText}</p>
          <p style={{ marginTop: 8, color: '#999' }}>{s.workingHours}</p>
          {s.mapEmbedUrl ? <iframe src={s.mapEmbedUrl} style={{ width: '100%', height: 320, border: 0, marginTop: 16, borderRadius: 8 }} loading="lazy" /> : null}
        </div>
      );
    }
    return <p className="font-body" style={{ fontSize: 14, color: '#555', lineHeight: 2, whiteSpace: 'pre-wrap' }}>{info[tab]?.content}</p>;
  };

  return (
    <SiteShell>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '50px 20px 70px' }}>
        <h1 className="font-display" style={{ fontSize: 40, fontWeight: 300, color: '#1a1a1a', textAlign: 'center' }}>Info &amp; Policies</h1>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginTop: 28, borderBottom: '1px solid #f0f0f0', paddingBottom: 16 }}>
          {TABS.map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)} className="font-body" style={{ fontSize: 12, letterSpacing: '0.05em', padding: '8px 14px', borderRadius: 20, border: tab === t.key ? '1px solid #ff6eb4' : '1px solid #e8e8e8', color: tab === t.key ? '#ff6eb4' : '#666', background: tab === t.key ? '#fdf0f6' : '#fff', cursor: 'pointer' }}>{t.label}</button>
          ))}
        </div>
        <div style={{ marginTop: 28 }}>{render()}</div>
      </div>
    </SiteShell>
  );
}
