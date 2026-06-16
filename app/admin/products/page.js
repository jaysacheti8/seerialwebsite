'use client';
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { uploadFiles, CATEGORY_OPTIONS, AGE_OPTIONS } from '@/lib/upload';
import { formatINR, slugify } from '@/lib/format';
import { Plus, Pencil, Trash2, X, Star } from 'lucide-react';

const EMPTY = { id: '', name: '', category: 'Dresses', ageGroup: '2-4', description: '', pricePerPiece: '', piecesPerSet: '', pricePerSet: '', material: '', moq: '', isFeatured: false, images: [], sizeGuideUrl: '' };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const fileRef = useRef(null);

  const load = async () => {
    try {
      const snap = await getDocs(collection(db, 'products'));
      setProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (e) { console.error(e); }
  };
  useEffect(() => { load(); }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const openNew = () => { setForm(EMPTY); setFiles([]); setPreviews([]); setSizeGuideFile(null); setSizeGuidePreview(''); setMsg(''); setShowForm(true); };
  const openEdit = (p) => { setForm({ ...EMPTY, ...p }); setFiles([]); setPreviews([]); setSizeGuideFile(null); setSizeGuidePreview(p.sizeGuideUrl || ''); setMsg(''); setShowForm(true); };

  const onFiles = (fl) => {
    const arr = Array.from(fl);
    setFiles((prev) => [...prev, ...arr]);
    setPreviews((prev) => [...prev, ...arr.map((f) => URL.createObjectURL(f))]);
  };

  const onSizeGuideFile = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSizeGuideFile(file);
      setSizeGuidePreview(URL.createObjectURL(file));
    }
  };

  const save = async () => {
    setBusy(true); setMsg('');
    try {
      const id = form.id?.trim() || `prod-${Date.now()}`;
      let uploaded = [];
      if (files.length) uploaded = await uploadFiles(files, `products/${id}`);
      
      let sizeGuideUrl = form.sizeGuideUrl || '';
      if (sizeGuideFile) {
        const [uploadedGuide] = await uploadFiles([sizeGuideFile], `products/${id}/sizeguide`);
        sizeGuideUrl = uploadedGuide;
      }
      
      const catOpt = CATEGORY_OPTIONS.find((c) => c.label === form.category) || CATEGORY_OPTIONS[0];
      const docData = {
        name: form.name,
        category: form.category,
        categorySlug: catOpt.slug,
        ageGroup: form.ageGroup,
        description: form.description,
        pricePerPiece: Number(form.pricePerPiece) || 0,
        piecesPerSet: Number(form.piecesPerSet) || 0,
        pricePerSet: Number(form.pricePerSet) || 0,
        material: form.material,
        moq: form.moq,
        isFeatured: !!form.isFeatured,
        images: [...(form.images || []), ...uploaded],
        sizeGuideUrl,
        createdAt: form.createdAt || serverTimestamp(),
      };
      await setDoc(doc(db, 'products', id), docData, { merge: true });
      setMsg('Saved successfully!');
      setShowForm(false);
      await load();
    } catch (e) {
      console.error(e);
      setMsg('Error saving. Ensure Firebase Storage & Firestore are enabled.');
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete this product?')) return;
    try { await deleteDoc(doc(db, 'products', id)); await load(); } catch (e) { console.error(e); }
  };

  const removeImage = (idx, isExisting) => {
    if (isExisting) setForm({ ...form, images: form.images.filter((_, i) => i !== idx) });
    else { setFiles(files.filter((_, i) => i !== idx)); setPreviews(previews.filter((_, i) => i !== idx)); }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 className="font-display" style={{ fontSize: 34, fontWeight: 300, color: '#1a1a1a' }}>Products</h1>
        <button onClick={openNew} className="font-body" style={btnPink}><Plus size={16} /> Add New Product</button>
      </div>
      {msg && <p className="font-body" style={{ fontSize: 13, color: msg.includes('Error') ? '#ef4444' : '#4caf50', marginBottom: 12 }}>{msg}</p>}

      <div style={{ border: '1px solid #f0f0f0', borderRadius: 8, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }} className="font-body">
          <thead><tr style={{ background: '#faf9f7', textAlign: 'left' }}>
            {['Image', 'Name', 'Category', 'Age', '₹/piece', 'Pieces/Set', '₹/Set', ''].map((h) => <th key={h} style={th}>{h}</th>)}
          </tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} style={{ borderTop: '1px solid #f0f0f0' }}>
                <td style={td}><div style={{ position: 'relative', width: 44, height: 56, background: '#fdf0f6' }}>{p.images?.[0] && <Image src={p.images[0]} alt="" fill style={{ objectFit: 'cover' }} sizes="44px" />}</div></td>
                <td style={td}>{p.name}</td>
                <td style={td}>{p.category}</td>
                <td style={td}>{p.ageGroup}</td>
                <td style={td}>{formatINR(p.pricePerPiece)}</td>
                <td style={td}>{p.piecesPerSet}</td>
                <td style={td}>{formatINR(p.pricePerSet)}</td>
                <td style={td}>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button onClick={() => openEdit(p)} style={{ color: '#666' }}><Pencil size={15} /></button>
                    <button onClick={() => remove(p.id)} style={{ color: '#ef4444' }}><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {!products.length && <tr><td colSpan={8} style={{ ...td, textAlign: 'center', color: '#999', padding: 40 }}>No products yet. Click “Add New Product”.</td></tr>}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', justifyContent: 'flex-end' }}>
          <div onClick={() => setShowForm(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} />
          <div style={{ position: 'relative', width: 'min(560px, 100%)', background: '#fff', height: '100%', overflowY: 'auto', padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <h2 className="font-display" style={{ fontSize: 24 }}>{form.createdAt ? 'Edit' : 'New'} Product</h2>
              <button onClick={() => setShowForm(false)}><X size={20} /></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field label="Product ID (optional)"><input value={form.id} onChange={set('id')} style={inp} className="font-body" placeholder="auto if blank" /></Field>
              <Field label="Product Name"><input value={form.name} onChange={set('name')} style={inp} className="font-body" /></Field>
              <Field label="Category"><select value={form.category} onChange={set('category')} style={inp} className="font-body">{CATEGORY_OPTIONS.map((c) => <option key={c.slug}>{c.label}</option>)}</select></Field>
              <Field label="Age Group"><select value={form.ageGroup} onChange={set('ageGroup')} style={inp} className="font-body">{AGE_OPTIONS.map((a) => <option key={a}>{a}</option>)}</select></Field>
              <Field label="Price per piece ₹"><input type="number" value={form.pricePerPiece} onChange={set('pricePerPiece')} style={inp} className="font-body" /></Field>
              <Field label="Pieces per set"><input type="number" value={form.piecesPerSet} onChange={set('piecesPerSet')} style={inp} className="font-body" /></Field>
              <Field label="Price per set ₹"><input type="number" value={form.pricePerSet} onChange={set('pricePerSet')} style={inp} className="font-body" /></Field>
              <Field label="MOQ info"><input value={form.moq} onChange={set('moq')} style={inp} className="font-body" /></Field>
            </div>
            <Field label="Description"><textarea value={form.description} onChange={set('description')} rows={4} style={{ ...inp, height: 'auto' }} className="font-body" /></Field>
            <Field label="Material & Care"><textarea value={form.material} onChange={set('material')} rows={3} style={{ ...inp, height: 'auto' }} className="font-body" /></Field>
            
            {/* Size Guide Upload */}
            <div className="font-body" style={{ fontSize: 12, color: '#666', marginTop: 16 }}>Size Guide Image</div>
            <div onClick={() => sizeGuideRef.current?.click()}
              style={{ border: '2px dashed rgba(255,110,180,0.4)', background: '#fdf0f6', borderRadius: 8, padding: 16, textAlign: 'center', cursor: 'pointer', marginTop: 6 }}>
              <span className="font-body" style={{ fontSize: 12, color: '#999' }}>Click to upload size guide image</span>
              <input ref={sizeGuideRef} type="file" accept="image/*" hidden onChange={onSizeGuideFile} />
            </div>
            {(sizeGuidePreview || form.sizeGuideUrl) && (
              <div style={{ marginTop: 10, position: 'relative', display: 'inline-block' }}>
                <img src={sizeGuidePreview || form.sizeGuideUrl} alt="Size guide" style={{ maxWidth: '100%', maxHeight: 200, borderRadius: 4 }} />
                <button onClick={() => { setSizeGuideFile(null); setSizeGuidePreview(''); setForm({ ...form, sizeGuideUrl: '' }); }} style={{ ...delBadge, top: 4, right: 4 }}>×</button>
              </div>
            )}
            
            <label className="font-body" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, margin: '16px 0 8px' }}>
              <input type="checkbox" checked={form.isFeatured} onChange={set('isFeatured')} /> <Star size={14} color="#ffd700" /> Featured / Hero product
            </label>

            <div className="font-body" style={{ fontSize: 12, color: '#666', marginTop: 8 }}>Images</div>
            <div onClick={() => fileRef.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFiles(e.dataTransfer.files); }}
              style={{ border: '2px dashed rgba(255,110,180,0.4)', background: '#fdf0f6', borderRadius: 8, padding: 24, textAlign: 'center', cursor: 'pointer', marginTop: 6 }}>
              <span className="font-body" style={{ fontSize: 12, color: '#999' }}>Drag & drop images here, or click to select</span>
              <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => onFiles(e.target.files)} />
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
              {(form.images || []).map((url, i) => (
                <div key={`e${i}`} style={{ position: 'relative', width: 64, height: 80 }}>
                  <Image src={url} alt="" fill style={{ objectFit: 'cover', borderRadius: 4 }} sizes="64px" />
                  <button onClick={() => removeImage(i, true)} style={delBadge}>×</button>
                </div>
              ))}
              {previews.map((url, i) => (
                <div key={`p${i}`} style={{ position: 'relative', width: 64, height: 80 }}>
                  <img src={url} alt="" style={{ width: 64, height: 80, objectFit: 'cover', borderRadius: 4 }} />
                  <button onClick={() => removeImage(i, false)} style={delBadge}>×</button>
                </div>
              ))}
            </div>

            <button onClick={save} disabled={busy} className="font-body" style={{ ...btnPink, width: '100%', justifyContent: 'center', marginTop: 20, opacity: busy ? 0.6 : 1 }}>{busy ? 'Saving…' : 'Save Product'}</button>
            {msg && <p className="font-body" style={{ fontSize: 12, color: msg.includes('Error') ? '#ef4444' : '#4caf50', marginTop: 10 }}>{msg}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return <label style={{ display: 'block', marginTop: 10 }}><span className="font-body" style={{ fontSize: 11, color: '#999', display: 'block', marginBottom: 4 }}>{label}</span>{children}</label>;
}
const inp = { width: '100%', height: 40, border: '1px solid #e0e0e0', borderRadius: 6, padding: '0 10px', fontSize: 13, outline: 'none' };
const th = { padding: '12px 14px', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999' };
const td = { padding: '10px 14px', fontSize: 13, color: '#1a1a1a' };
const btnPink = { display: 'inline-flex', alignItems: 'center', gap: 6, background: '#ff6eb4', color: '#fff', border: 'none', borderRadius: 6, padding: '10px 16px', fontSize: 13, cursor: 'pointer' };
const delBadge = { position: 'absolute', top: -6, right: -6, width: 18, height: 18, borderRadius: '50%', background: '#ef4444', color: '#fff', fontSize: 12, border: 'none', cursor: 'pointer', lineHeight: '18px' };
