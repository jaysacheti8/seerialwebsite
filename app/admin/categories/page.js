'use client';
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import { uploadFiles } from '@/lib/upload';
import { DEMO_CATEGORIES } from '@/lib/demoData';
import { X } from 'lucide-react';

export default function AdminCategories() {
  const [cats, setCats] = useState([]);
  const [editing, setEditing] = useState(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const fileRef = useRef(null);

  const load = async () => {
    try {
      const snap = await getDocs(collection(db, 'categories'));
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      // Seed UI with the default category list (merge stored covers).
      const merged = DEMO_CATEGORIES.map((dc) => {
        const found = items.find((i) => i.id === dc.id || i.slug === dc.slug);
        return { ...dc, ...(found || {}) };
      });
      setCats(merged);
    } catch (e) { setCats(DEMO_CATEGORIES); }
  };
  useEffect(() => { load(); }, []);

  const open = (c) => { setEditing({ ...c }); setFile(null); setPreview(''); setMsg(''); };

  const save = async () => {
    setBusy(true); setMsg('');
    try {
      let coverImageUrl = editing.coverImageUrl || '';
      if (file) { const urls = await uploadFiles([file], `categories/${editing.id}`); coverImageUrl = urls[0]; }
      await setDoc(doc(db, 'categories', editing.id), {
        name: editing.name, slug: editing.slug, coverImageUrl, productCount: Number(editing.productCount) || 0, order: editing.order || 0,
      }, { merge: true });
      setMsg('Saved! This cover now shows on the home page.');
      setEditing(null);
      await load();
    } catch (e) { console.error(e); setMsg('Error saving. Ensure Storage & Firestore enabled.'); }
    finally { setBusy(false); }
  };

  return (
    <div>
      <h1 className="font-display" style={{ fontSize: 34, fontWeight: 300, color: '#1a1a1a', marginBottom: 8 }}>Categories</h1>
      <p className="font-body" style={{ fontSize: 13, color: '#999', marginBottom: 24 }}>Upload a cover photo for each category — it appears on the home page category cards.</p>
      {msg && <p className="font-body" style={{ fontSize: 13, color: msg.includes('Error') ? '#ef4444' : '#4caf50', marginBottom: 12 }}>{msg}</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
        {cats.map((c) => (
          <div key={c.id} style={{ border: '1px solid #f0f0f0', borderRadius: 8, overflow: 'hidden' }}>
            <div style={{ position: 'relative', height: 140, background: '#fdf0f6' }}>{c.coverImageUrl && <Image src={c.coverImageUrl} alt={c.name} fill style={{ objectFit: 'cover' }} sizes="220px" />}</div>
            <div style={{ padding: 14 }}>
              <div className="font-body" style={{ fontSize: 14, color: '#1a1a1a' }}>{c.name}</div>
              <div className="font-body" style={{ fontSize: 11, color: '#999' }}>{c.productCount || 0} products</div>
              <button onClick={() => open(c)} className="font-body" style={{ marginTop: 10, fontSize: 12, color: '#ff6eb4', border: '1px solid #ff6eb4', borderRadius: 6, padding: '6px 12px', background: '#fff', cursor: 'pointer' }}>Edit Cover</button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={() => setEditing(null)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} />
          <div style={{ position: 'relative', width: 'min(440px,100%)', background: '#fff', borderRadius: 10, padding: 28, margin: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 className="font-display" style={{ fontSize: 22 }}>Edit Category</h2>
              <button onClick={() => setEditing(null)}><X size={20} /></button>
            </div>
            <label className="font-body" style={{ fontSize: 11, color: '#999' }}>Name</label>
            <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} style={inp} className="font-body" />
            <label className="font-body" style={{ fontSize: 11, color: '#999', marginTop: 10, display: 'block' }}>Product count</label>
            <input type="number" value={editing.productCount || 0} onChange={(e) => setEditing({ ...editing, productCount: e.target.value })} style={inp} className="font-body" />
            <div onClick={() => fileRef.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) { setFile(f); setPreview(URL.createObjectURL(f)); } }}
              style={{ border: '2px dashed rgba(255,110,180,0.4)', background: '#fdf0f6', borderRadius: 8, padding: 20, textAlign: 'center', cursor: 'pointer', marginTop: 14 }}>
              <span className="font-body" style={{ fontSize: 12, color: '#999' }}>Click or drop a cover image</span>
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files[0]; if (f) { setFile(f); setPreview(URL.createObjectURL(f)); } }} />
            </div>
            {(preview || editing.coverImageUrl) && <img src={preview || editing.coverImageUrl} alt="" style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 6, marginTop: 12 }} />}
            <button onClick={save} disabled={busy} className="font-body" style={{ width: '100%', height: 44, background: '#ff6eb4', color: '#fff', border: 'none', borderRadius: 6, marginTop: 16, cursor: 'pointer', opacity: busy ? 0.6 : 1 }}>{busy ? 'Saving…' : 'Save Cover'}</button>
          </div>
        </div>
      )}
    </div>
  );
}
const inp = { width: '100%', height: 40, border: '1px solid #e0e0e0', borderRadius: 6, padding: '0 10px', fontSize: 13, outline: 'none', marginTop: 4 };
