'use client';
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { formatINR } from '@/lib/format';
import { X } from 'lucide-react';

export default function AdminInquiries() {
  const [rows, setRows] = useState([]);
  const [view, setView] = useState(null);
  useEffect(() => {
    (async () => {
      try {
        const snap = await getDocs(collection(db, 'inquiries'));
        setRows(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (e) { console.error(e); }
    })();
  }, []);
  const fmtDate = (ts) => { try { return ts?.toDate ? ts.toDate().toLocaleDateString('en-IN') : '-'; } catch { return '-'; } };
  return (
    <div>
      <h1 className="font-display" style={{ fontSize: 34, fontWeight: 300, color: '#1a1a1a', marginBottom: 24 }}>Inquiries</h1>
      <div style={{ border: '1px solid #f0f0f0', borderRadius: 8, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }} className="font-body">
          <thead><tr style={{ background: '#faf9f7', textAlign: 'left' }}>{['Date', 'Business', 'City', 'Items', 'Grand Total', ''].map((h) => <th key={h} style={th}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} style={{ borderTop: '1px solid #f0f0f0' }}>
                <td style={td}>{fmtDate(r.sentAt)}</td><td style={td}>{r.businessName}</td><td style={td}>{r.city}</td>
                <td style={td}>{r.items?.length || 0}</td><td style={td}>{formatINR(r.grandTotal)}</td>
                <td style={td}><button onClick={() => setView(r)} className="font-body" style={{ color: '#ff6eb4' }}>View</button></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6} style={{ ...td, textAlign: 'center', color: '#999', padding: 40 }}>No inquiries yet.</td></tr>}
          </tbody>
        </table>
      </div>
      {view && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={() => setView(null)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} />
          <div style={{ position: 'relative', width: 'min(520px,100%)', background: '#fff', borderRadius: 10, padding: 28, margin: 20, maxHeight: '85vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 className="font-display" style={{ fontSize: 22 }}>{view.businessName}</h2>
              <button onClick={() => setView(null)}><X size={20} /></button>
            </div>
            <p className="font-body" style={{ fontSize: 12, color: '#999' }}>{view.city} {view.gstin ? `· ${view.gstin}` : ''}</p>
            <div style={{ marginTop: 14 }}>
              {(view.items || []).map((it, i) => (
                <div key={i} className="font-body" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '6px 0', borderBottom: '1px solid #f5f5f5' }}>
                  <span>{it.productName} × {it.sets}</span><span style={{ color: '#c2185b' }}>{formatINR(it.lineTotal)}</span>
                </div>
              ))}
            </div>
            <div className="font-display" style={{ fontSize: 24, color: '#c2185b', marginTop: 12, textAlign: 'right' }}>{formatINR(view.grandTotal)}</div>
            {view.whatsappMessageText && <pre className="font-body" style={{ whiteSpace: 'pre-wrap', fontSize: 11, color: '#666', background: '#faf9f7', padding: 12, borderRadius: 6, marginTop: 12 }}>{view.whatsappMessageText}</pre>}
          </div>
        </div>
      )}
    </div>
  );
}
const th = { padding: '12px 14px', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999' };
const td = { padding: '10px 14px', fontSize: 13, color: '#1a1a1a' };
