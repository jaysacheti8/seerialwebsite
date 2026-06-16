'use client';
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState, useRef } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { uploadFiles } from '@/lib/upload';
import { JOURNEY_STATS } from '@/lib/demoData';
import { Plus, Trash2 } from 'lucide-react';

export default function AdminJourney() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState(JOURNEY_STATS);
  const [form, setForm] = useState({ id: '', year: '', title: '', description: '', order: 1 });
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');
  const fileRef = useRef(null);

  const load = async () => {
    try {
      const snap = await getDocs(collection(db, 'journeyMilestones'));
      setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (a.order || 0) - (b.order || 0)));
    } catch (e) { /* ignore */ }
  };
  useEffect(() => { load(); }, []);

  const saveMilestone = async () => {
    setMsg('');
    try {
      const id = form.id || `m-${Date.now()}`;
      let imageUrl = form.imageUrl || '';
      if (file) imageUrl = (await uploadFiles([file], `journey/${id}`))[0];
      await setDoc(doc(db, 'journeyMilestones', id), { year: form.year, title: form.title, description: form.description, order: Number(form.order) || 1, imageUrl, createdAt: serverTimestamp() }, { merge: true });
      setForm({ id: '', year: '', title: '', description: '', order: 1 }); setFile(null); setMsg('Milestone saved.');
      await load();
    } catch (e) { setMsg('Error saving milestone.'); }
  };
  const del = async (id) => { if (confirm('Delete?')) { await deleteDoc(doc(db, 'journeyMilestones', id)); load(); } };

  const saveStats = async () => {
    try { await setDoc(doc(db, 'journeyStats', 'config'), stats); setMsg('Stats saved.'); } catch (e) { setMsg('Error saving stats.'); }
  };

  return (
    <div>
      <h1 className="font-display" style={{ fontSize: 34, fontWeight: 300, color: '#1a1a1a', marginBottom: 8 }}>Journey</h1>
      {msg && <p className="font-body" style={{ fontSize: 13, color: msg.includes('Error') ? '#ef4444' : '#4caf50', marginBottom: 12 }}>{msg}</p>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div>
          <h3 className="font-body" style={{ fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999', marginBottom: 12 }}>Milestones</h3>
          {items.map((m) => (
            <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #f0f0f0', borderRadius: 6, padding: 12, marginBottom: 8 }}>
              <div><div className="font-body" style={{ fontSize: 12, color: '#ff6eb4' }}>{m.year}</div><div className="font-body" style={{ fontSize: 14 }}>{m.title}</div></div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => setForm({ id: m.id, year: m.year, title: m.title, description: m.description, order: m.order, imageUrl: m.imageUrl })} className="font-body" style={{ fontSize: 12, color: '#666' }}>Edit</button>
                <button onClick={() => del(m.id)} style={{ color: '#ef4444' }}><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
          <div style={{ border: '1px solid #f0f0f0', borderRadius: 8, padding: 16, marginTop: 12 }}>
            <input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="Year" style={inp} className="font-body" />
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" style={inp} className="font-body" />
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" rows={3} style={{ ...inp, height: 'auto' }} className="font-body" />
            <input value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} type="number" placeholder="Order" style={inp} className="font-body" />
            <input ref={fileRef} type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} className="font-body" style={{ fontSize: 12, marginTop: 8 }} />
            <button onClick={saveMilestone} className="font-body" style={{ ...btn, marginTop: 10 }}><Plus size={14} /> Save Milestone</button>
          </div>
        </div>
        <div>
          <h3 className="font-body" style={{ fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999', marginBottom: 12 }}>Stats</h3>
          <div style={{ border: '1px solid #f0f0f0', borderRadius: 8, padding: 16 }}>
            <Label t="Products Sold" /><input value={stats.productsSold} onChange={(e) => setStats({ ...stats, productsSold: e.target.value })} style={inp} className="font-body" />
            <Label t="Retail Partners" /><input value={stats.retailersTiedUp} onChange={(e) => setStats({ ...stats, retailersTiedUp: e.target.value })} style={inp} className="font-body" />
            <Label t="Cities Reached" /><input value={stats.citiesReached} onChange={(e) => setStats({ ...stats, citiesReached: e.target.value })} style={inp} className="font-body" />
            <button onClick={saveStats} className="font-body" style={{ ...btn, marginTop: 12 }}>Save Stats</button>
          </div>
        </div>
      </div>
    </div>
  );
}
function Label({ t }) { return <div className="font-body" style={{ fontSize: 11, color: '#999', marginTop: 8 }}>{t}</div>; }
const inp = { width: '100%', height: 38, border: '1px solid #e0e0e0', borderRadius: 6, padding: '0 10px', fontSize: 13, outline: 'none', marginTop: 6 };
const btn = { display: 'inline-flex', alignItems: 'center', gap: 6, background: '#ff6eb4', color: '#fff', border: 'none', borderRadius: 6, padding: '10px 16px', fontSize: 13, cursor: 'pointer' };
