'use client';

import { useState } from 'react';
import { buildWhatsAppUrl, formatINR } from '@/lib/format';
import { CATEGORY_OPTIONS } from '@/lib/upload';
import { Plus, X } from 'lucide-react';

const SIZES = ['10','12','14','16','18','20','22','24','26','28','30','32','34','36','38','40'];

export default function AdminOrderForm() {
  const [head, setHead] = useState({ store: '', location: '', category: 'Dresses', type: 'Challan' });
  const [rows, setRows] = useState([{ item: '', colour: '', size: '10', price: '' }]);
  const [notes, setNotes] = useState('');

  const addRow = () => setRows([...rows, { item: '', colour: '', size: '10', price: '' }]);
  const updRow = (i, k, v) => setRows(rows.map((r, idx) => idx === i ? { ...r, [k]: v } : r));
  const delRow = (i) => setRows(rows.filter((_, idx) => idx !== i));

  const send = () => {
    let m = `*Order Form — Seerial Apparel*\n\nStore: ${head.store}\nLocation: ${head.location}\nCategory: ${head.category}\nType: ${head.type}\n\n*Items:*\n`;
    rows.forEach((r, i) => { m += `${i + 1}. ${r.item} | ${r.colour} | Size ${r.size} | ${formatINR(r.price)}\n`; });
    if (notes) m += `\nNotes: ${notes}`;
    window.open(buildWhatsAppUrl(m), '_blank');
    setHead({ store: '', location: '', category: 'Dresses', type: 'Challan' });
    setRows([{ item: '', colour: '', size: '10', price: '' }]);
    setNotes('');
  };

  return (
    <div>
      <h1 className="font-display" style={{ fontSize: 34, fontWeight: 300, color: '#1a1a1a', marginBottom: 20 }}>Order Form</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, maxWidth: 700 }}>
        <input value={head.store} onChange={(e) => setHead({ ...head, store: e.target.value })} placeholder="Store Name" style={inp} className="font-body" />
        <input value={head.location} onChange={(e) => setHead({ ...head, location: e.target.value })} placeholder="Location" style={inp} className="font-body" />
        <select value={head.category} onChange={(e) => setHead({ ...head, category: e.target.value })} style={inp} className="font-body">{CATEGORY_OPTIONS.map((c) => <option key={c.slug}>{c.label}</option>)}</select>
        <select value={head.type} onChange={(e) => setHead({ ...head, type: e.target.value })} style={inp} className="font-body"><option>Challan</option><option>Bill 65%</option></select>
      </div>

      <div style={{ marginTop: 20, maxWidth: 820 }}>
        {rows.map((r, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
            <input value={r.item} onChange={(e) => updRow(i, 'item', e.target.value)} placeholder="Item No." style={{ ...inp, flex: 1 }} className="font-body" />
            <input value={r.colour} onChange={(e) => updRow(i, 'colour', e.target.value)} placeholder="Colour" style={{ ...inp, flex: 1 }} className="font-body" />
            <select value={r.size} onChange={(e) => updRow(i, 'size', e.target.value)} style={{ ...inp, width: 90 }} className="font-body">{SIZES.map((s) => <option key={s}>{s}</option>)}</select>
            <input value={r.price} onChange={(e) => updRow(i, 'price', e.target.value)} type="number" placeholder="Price ₹" style={{ ...inp, width: 110 }} className="font-body" />
            <button onClick={() => delRow(i)} style={{ color: '#ef4444' }}><X size={16} /></button>
          </div>
        ))}
        <button onClick={addRow} className="font-body" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#ff6eb4', border: '1px solid #ff6eb4', borderRadius: 6, padding: '8px 14px', background: '#fff', cursor: 'pointer', marginTop: 4 }}><Plus size={14} /> Add Another Item</button>
      </div>

      <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes (optional)" rows={3} style={{ ...inp, height: 'auto', maxWidth: 700, marginTop: 16 }} className="font-body" />
      <div>
        <button onClick={send} className="font-body" style={{ marginTop: 16, background: '#ff6eb4', color: '#fff', border: 'none', borderRadius: 6, padding: '14px 28px', fontSize: 13, letterSpacing: '0.1em', cursor: 'pointer' }}>Send on WhatsApp</button>
      </div>
    </div>
  );
}
const inp = { height: 42, border: '1px solid #e0e0e0', borderRadius: 6, padding: '0 12px', fontSize: 13, outline: 'none' };
