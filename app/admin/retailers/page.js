'use client';
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function AdminRetailers() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    (async () => {
      try {
        const snap = await getDocs(collection(db, 'users'));
        setRows(snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((u) => u.role === 'retailer'));
      } catch (e) { console.error(e); }
    })();
  }, []);
  return (
    <div>
      <h1 className="font-display" style={{ fontSize: 34, fontWeight: 300, color: '#1a1a1a', marginBottom: 24 }}>Retailers</h1>
      <div style={{ border: '1px solid #f0f0f0', borderRadius: 8, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }} className="font-body">
          <thead><tr style={{ background: '#faf9f7', textAlign: 'left' }}>{['Business', 'Owner', 'Phone', 'GSTIN', 'City'].map((h) => <th key={h} style={th}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} style={{ borderTop: '1px solid #f0f0f0' }}>
                <td style={td}>{r.businessName}</td><td style={td}>{r.ownerName}</td><td style={td}>{r.phone}</td><td style={td}>{r.gstin}</td><td style={td}>{r.city}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={5} style={{ ...td, textAlign: 'center', color: '#999', padding: 40 }}>No retailers registered yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
const th = { padding: '12px 14px', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999' };
const td = { padding: '10px 14px', fontSize: 13, color: '#1a1a1a' };
