'use client';

import { useState, useEffect } from 'react';
import { getHeroSlides, updateHeroSlides } from '@/lib/adminData';
import { Plus, Trash2, Save, Upload } from 'lucide-react';

export default function HeroManager() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadSlides();
  }, []);

  async function loadSlides() {
    setLoading(true);
    const data = await getHeroSlides();
    if (data.length === 0) {
      setSlides([
        { id: 1, title: 'Festive Edit — Pink & Gold', image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=1920', href: '/collections/festive-sets', cta: 'Explore Festive Sets' },
        { id: 2, title: 'Summer Collection 2025', image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=1920', href: '/collections/dresses', cta: 'Shop Now' },
        { id: 3, title: 'Everyday Essentials', image: 'https://images.unsplash.com/photo-1519689373023-dd07c7988e93?w=1920', href: '/collections/co-ord-sets', cta: 'Browse Collection' }
      ]);
    } else {
      setSlides(data);
    }
    setLoading(false);
  }

  function addSlide() {
    const newSlide = {
      id: Date.now(),
      title: 'New Slide Title',
      image: '',
      href: '/collections/dresses',
      cta: 'Browse Collection'
    };
    setSlides([...slides, newSlide]);
  }

  function removeSlide(id) {
    setSlides(slides.filter(s => s.id !== id));
  }

  function updateSlide(id, field, value) {
    setSlides(slides.map(s => s.id === id ? { ...s, [field]: value } : s));
  }

  async function handleImageUpload(slideId, event) {
    const file = event.target.files?.[0];
    if (!file) return;

    // Show loading state
    setMessage('Uploading image...');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload-image', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        updateSlide(slideId, 'image', data.url);
        setMessage('Image uploaded successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Error uploading image: ' + data.error);
      }
    } catch (error) {
      setMessage('Error uploading image: ' + error.message);
    }
  }

  async function saveSlides() {
    setSaving(true);
    setMessage('');
    const result = await updateHeroSlides(slides);
    setSaving(false);
    if (result.success) {
      setMessage('Hero carousel updated successfully!');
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
    <div style={{ padding: '40px 20px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
        <h1 className="font-display" style={{ fontSize: 32, color: '#1a1a1a' }}>Hero Carousel Manager</h1>
        <button
          onClick={addSlide}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#ff6eb4', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: 6, cursor: 'pointer', fontWeight: 600 }}
        >
          <Plus size={18} />
          Add Slide
        </button>
      </div>

      {message && (
        <div style={{ padding: 16, background: message.includes('Error') ? '#ffebee' : '#e8f5e9', color: message.includes('Error') ? '#c62828' : '#2e7d32', borderRadius: 6, marginBottom: 20 }}>
          {message}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {slides.map((slide, idx) => (
          <div key={slide.id} style={{ background: '#fff', padding: 24, borderRadius: 12, border: '1px solid #e0e0e0', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 className="font-body" style={{ fontSize: 18, fontWeight: 600, color: '#ff6eb4' }}>Slide {idx + 1}</h3>
              <button
                onClick={() => removeSlide(slide.id)}
                style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#ef4444', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 6, cursor: 'pointer' }}
              >
                <Trash2 size={16} />
                Remove
              </button>
            </div>

            <div style={{ display: 'grid', gap: 16 }}>
              <div>
                <label className="font-body" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: '#666' }}>Title</label>
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => updateSlide(slide.id, 'title', e.target.value)}
                  style={{ width: '100%', padding: '12px 16px', border: '1px solid #e0e0e0', borderRadius: 6, fontSize: 14 }}
                  placeholder="Slide title"
                />
              </div>

              <div>
                <label className="font-body" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: '#666' }}>Image</label>
                
                {/* File Upload Button */}
                <div style={{ marginBottom: 12 }}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(slide.id, e)}
                    style={{ display: 'none' }}
                    id={`upload-${slide.id}`}
                  />
                  <label
                    htmlFor={`upload-${slide.id}`}
                    style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      gap: 8, 
                      background: '#ff6eb4', 
                      color: '#fff', 
                      padding: '10px 20px', 
                      borderRadius: 6, 
                      cursor: 'pointer',
                      fontSize: 14,
                      fontWeight: 600,
                      border: 'none'
                    }}
                  >
                    <Upload size={16} />
                    Upload Image from Device
                  </label>
                </div>

                {/* URL Input */}
                <div style={{ marginBottom: 8 }}>
                  <span className="font-body" style={{ fontSize: 12, color: '#999', marginBottom: 4, display: 'block' }}>Or enter image URL:</span>
                  <input
                    type="text"
                    value={slide.image}
                    onChange={(e) => updateSlide(slide.id, 'image', e.target.value)}
                    style={{ width: '100%', padding: '12px 16px', border: '1px solid #e0e0e0', borderRadius: 6, fontSize: 14 }}
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                {/* Image Preview */}
                {slide.image && (
                  <img src={slide.image} alt="Preview" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 6, marginTop: 12 }} />
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label className="font-body" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: '#666' }}>Link (href)</label>
                  <input
                    type="text"
                    value={slide.href}
                    onChange={(e) => updateSlide(slide.id, 'href', e.target.value)}
                    style={{ width: '100%', padding: '12px 16px', border: '1px solid #e0e0e0', borderRadius: 6, fontSize: 14 }}
                    placeholder="/collections/dresses"
                  />
                </div>
                <div>
                  <label className="font-body" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: '#666' }}>Button Text</label>
                  <input
                    type="text"
                    value={slide.cta}
                    onChange={(e) => updateSlide(slide.id, 'cta', e.target.value)}
                    style={{ width: '100%', padding: '12px 16px', border: '1px solid #e0e0e0', borderRadius: 6, fontSize: 14 }}
                    placeholder="Browse Collection"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center' }}>
        <button
          onClick={saveSlides}
          disabled={saving}
          style={{ display: 'flex', alignItems: 'center', gap: 10, background: saving ? '#ccc' : '#4caf50', color: '#fff', border: 'none', padding: '16px 48px', borderRadius: 8, cursor: saving ? 'not-allowed' : 'pointer', fontSize: 16, fontWeight: 600 }}
        >
          <Save size={20} />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
