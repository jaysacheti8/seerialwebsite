'use client';

import { useState, useEffect } from 'react';
import { getMarqueeText, updateMarqueeText } from '@/lib/adminData';
import { Save } from 'lucide-react';

export default function MarqueeEditor() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadText();
  }, []);

  async function loadText() {
    setLoading(true);
    const marqueeText = await getMarqueeText();
    setText(marqueeText);
    setLoading(false);
  }

  async function saveText() {
    setSaving(true);
    setMessage('');
    const result = await updateMarqueeText(text);
    setSaving(false);
    if (result.success) {
      setMessage('Marquee text updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage('Error: ' + result.error);
    }
  }

  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 20px', maxWidth: 800, margin: '0 auto' }}>
      <h1 className="font-display" style={{ fontSize: 32, color: '#1a1a1a', marginBottom: 10 }}>Marquee Text Editor</h1>
      <p className="font-body" style={{ fontSize: 14, color: '#666', marginBottom: 30 }}>Edit the scrolling text that appears below the header. Text displays exactly as you type it.</p>

      {message && (
        <div style={{ padding: 16, background: message.includes('Error') ? '#ffebee' : '#e8f5e9', color: message.includes('Error') ? '#c62828' : '#2e7d32', borderRadius: 6, marginBottom: 20 }}>
          {message}
        </div>
      )}

      <div style={{ background: '#fff', padding: 24, borderRadius: 12, border: '1px solid #e0e0e0', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: 24 }}>
        <label className="font-body" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 12, color: '#666' }}>
          Marquee Text
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ width: '100%', minHeight: 120, padding: '16px', border: '1px solid #e0e0e0', borderRadius: 8, fontSize: 14, fontFamily: 'Lora, serif', resize: 'vertical' }}
          placeholder="★ NEW ARRIVALS 2026"
        />
        <p className="font-body" style={{ fontSize: 12, color: '#999', marginTop: 8 }}>
          • Text displays exactly as you type (spaces and all special characters preserved)<br/>
          • Optional: Use ★ for stars, or any other text/symbols you want<br/>
          • Text will repeat automatically for continuous scrolling
        </p>
      </div>

      {/* Preview */}
      <div style={{ marginBottom: 32 }}>
        <h3 className="font-body" style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: '#666' }}>Preview:</h3>
        <div style={{ background: '#ff6eb4', color: '#fff', padding: '12px 0', overflow: 'hidden', borderRadius: 6 }}>
          <div style={{ display: 'flex', whiteSpace: 'pre', animation: 'marqueePreview 20s linear infinite' }}>
            <span className="font-body" style={{ fontSize: 11, letterSpacing: '0.2em', fontWeight: 600 }}>{text}   {text}   </span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button
          onClick={saveText}
          disabled={saving}
          style={{ display: 'flex', alignItems: 'center', gap: 10, background: saving ? '#ccc' : '#4caf50', color: '#fff', border: 'none', padding: '16px 48px', borderRadius: 8, cursor: saving ? 'not-allowed' : 'pointer', fontSize: 16, fontWeight: 600 }}
        >
          <Save size={20} />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <style jsx>{`
        @keyframes marqueePreview {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
