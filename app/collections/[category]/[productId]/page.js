'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SiteShell from '@/components/SiteShell';
import { useProduct, useProducts } from '@/lib/useData';
import { useAuth } from '@/lib/AuthContext';
import { useCart } from '@/lib/CartContext';
import { useParticles } from '@/components/SiteShell';
import { formatINR, buildWhatsAppUrl } from '@/lib/format';

export default function ProductDetailPage({ params }) {
  const { data: product } = useProduct(params.productId);
  const { data: related } = useProducts(params.category);
  const { isRetailer } = useAuth();
  const { addItem } = useCart();
  const { triggerParticles } = useParticles() || {};
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  if (!product) {
    return <SiteShell><div style={{ padding: 80, textAlign: 'center' }} className="font-body">Loading product…</div></SiteShell>;
  }

  const images = product.images || [];
  const total = quantity * (product.pricePerSet || 0);
  const waText = `Hi Seerial Apparel, I'm interested in *${product.name}* (${product.id}). I'd like ${quantity} set(s).`;
  
  // Default size guide if product doesn't have one
  const sizeGuideUrl = product.sizeGuideImage || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&h=900&fit=crop';

  const handleAddToInquiry = (e) => {
    console.log('Add to Inquiry clicked');
    addItem({ productId: product.id, productName: product.name, sets: quantity, pricePerSet: product.pricePerSet });
    if (triggerParticles) {
      triggerParticles(e);
    }
  };

  const handleWhatsAppInquiry = (e) => {
    console.log('WhatsApp inquiry clicked');
    if (triggerParticles) {
      triggerParticles(e);
    }
    setTimeout(() => {
      window.open(buildWhatsAppUrl(waText), '_blank');
    }, 400);
  };

  return (
    <SiteShell>
      {/* Breadcrumb */}
      <div style={{ padding: '20px', maxWidth: 1600, margin: '0 auto', background: 'rgba(255, 255, 255, 0.5)' }}>
        <div className="font-body" style={{ fontSize: 12, color: '#999' }}>
          <Link href="/" style={{ color: '#999', textDecoration: 'none' }}>Home</Link>
          <span style={{ margin: '0 8px' }}>›</span>
          <Link href={`/collections/${params.category}`} style={{ color: '#999', textDecoration: 'none' }}>Collection</Link>
          <span style={{ margin: '0 8px' }}>›</span>
          <span style={{ color: '#1a1a1a' }}>{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <div style={{ maxWidth: 1600, margin: '0 auto', padding: '40px 20px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 60, alignItems: 'start' }}>
          
          {/* LEFT: Professional Image Grid */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 16 }}>
              {images.slice(0, 4).map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  style={{ 
                    position: 'relative', 
                    aspectRatio: '3/4', 
                    background: 'linear-gradient(135deg, #fdf0f6 0%, #ffe4f0 100%)',
                    borderRadius: 12,
                    overflow: 'hidden',
                    boxShadow: '0 4px 20px rgba(255, 110, 180, 0.08)',
                    border: '1px solid rgba(255, 110, 180, 0.1)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ scale: 1.02, boxShadow: '0 8px 30px rgba(255, 110, 180, 0.15)' }}
                >
                  <Image 
                    src={img} 
                    alt={`${product.name} - View ${idx + 1}`}
                    fill 
                    style={{ objectFit: 'cover' }} 
                    sizes="(max-width: 768px) 100vw, 40vw"
                    priority={idx < 2}
                  />
                </motion.div>
              ))}
            </div>

            {/* Additional Images Row */}
            {images.length > 4 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                {images.slice(4, 8).map((img, idx) => (
                  <motion.div
                    key={idx + 4}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: (idx + 4) * 0.05 }}
                    style={{ 
                      position: 'relative', 
                      aspectRatio: '1', 
                      background: '#fdf0f6',
                      borderRadius: 8,
                      overflow: 'hidden',
                      border: '1px solid rgba(255, 110, 180, 0.1)'
                    }}
                  >
                    <Image 
                      src={img} 
                      alt={`${product.name} - Detail ${idx + 5}`}
                      fill 
                      style={{ objectFit: 'cover' }} 
                      sizes="200px"
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Product Information */}
          <div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              style={{ position: 'sticky', top: 100 }}
            >
              {/* Product Name */}
              <h1 className="font-display" style={{ 
                fontSize: 40, 
                fontWeight: 500, 
                color: '#1a1a1a', 
                marginBottom: 12,
                lineHeight: 1.2
              }}>
                {product.name}
              </h1>
              
              {/* Product ID */}
              <div style={{ 
                display: 'inline-block',
                padding: '4px 12px',
                background: 'rgba(255, 110, 180, 0.1)',
                borderRadius: 20,
                marginBottom: 24
              }}>
                <p className="font-body" style={{ fontSize: 11, color: '#ff6eb4', fontWeight: 600, letterSpacing: '0.05em' }}>
                  ID: {product.id}
                </p>
              </div>

              {/* Price */}
              <div style={{ marginBottom: 32 }}>
                <div className="font-display" style={{ fontSize: 48, color: '#c2185b', fontWeight: 700, lineHeight: 1 }}>
                  {formatINR(product.pricePerSet)}
                </div>
                <span className="font-body" style={{ fontSize: 14, color: '#999' }}>per set (wholesale price)</span>
              </div>

              {/* Description */}
              {product.description && (
                <div style={{ 
                  background: 'rgba(255, 228, 240, 0.4)', 
                  borderLeft: '4px solid #ff6eb4', 
                  padding: 20, 
                  marginBottom: 24, 
                  borderRadius: '0 8px 8px 0'
                }}>
                  <p className="font-body" style={{ fontSize: 14, lineHeight: 1.7, color: '#555' }}>
                    {product.description}
                  </p>
                </div>
              )}

              {/* Set Information Card */}
              <div style={{ 
                background: 'linear-gradient(135deg, #fdf0f6 0%, #fff 100%)', 
                padding: 20, 
                borderRadius: 12, 
                marginBottom: 24,
                border: '1px solid rgba(255, 110, 180, 0.15)',
                boxShadow: '0 2px 12px rgba(255, 110, 180, 0.06)'
              }}>
                <div className="font-body" style={{ fontSize: 13, fontWeight: 700, color: '#1a1a1a', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 18 }}>📦</span>
                  Set Information
                </div>
                <p className="font-body" style={{ fontSize: 13, lineHeight: 1.6, color: '#666' }}>
                  Complete set with <strong>{product.piecesPerSet || 'multiple'} pieces</strong>. Assorted size mix as packed by brand. Sold as complete sets only.
                </p>
              </div>

              {/* Size Guide Link - Always visible */}
              <button
                onClick={() => setShowSizeGuide(true)}
                className="font-body"
                style={{ 
                  fontSize: 13, 
                  color: '#ff6eb4', 
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer', 
                  padding: 0, 
                  marginBottom: 24,
                  textDecoration: 'underline',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontWeight: 600
                }}
              >
                <span style={{ fontSize: 16 }}>📏</span>
                View Size Guide
              </button>

              {/* Quantity Selector */}
              <div style={{ marginBottom: 32 }}>
                <div className="font-body" style={{ 
                  fontSize: 12, 
                  letterSpacing: '0.05em', 
                  textTransform: 'uppercase', 
                  color: '#999', 
                  marginBottom: 12,
                  fontWeight: 600
                }}>
                  Quantity (Sets)
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', border: '2px solid #e0e0e0', borderRadius: 8, background: '#fff' }}>
                    <button
                      onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                      style={{ 
                        width: 48, 
                        height: 48, 
                        border: 'none', 
                        background: 'transparent', 
                        cursor: 'pointer', 
                        fontSize: 20,
                        color: quantity === 1 ? '#ccc' : '#1a1a1a'
                      }}
                      disabled={quantity === 1}
                    >
                      −
                    </button>
                    <span className="font-body" style={{ 
                      fontSize: 20, 
                      fontWeight: 700, 
                      minWidth: 50, 
                      textAlign: 'center',
                      color: '#1a1a1a'
                    }}>
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      style={{ 
                        width: 48, 
                        height: 48, 
                        border: 'none', 
                        background: 'transparent', 
                        cursor: 'pointer', 
                        fontSize: 20,
                        color: '#1a1a1a'
                      }}
                    >
                      +
                    </button>
                  </div>
                  <div className="font-body" style={{ fontSize: 15, color: '#666' }}>
                    Total: <span style={{ fontSize: 18, fontWeight: 700, color: '#c2185b' }}>{formatINR(total)}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons - FIXED FOR PARTICLES */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {/* Add to Inquiry Cart Button */}
                <button
                  onClick={handleAddToInquiry}
                  className="font-body"
                  style={{ 
                    width: '100%', 
                    padding: '18px 24px', 
                    background: '#1a1a1a', 
                    color: '#fff', 
                    border: 'none', 
                    borderRadius: 10,
                    fontSize: 14, 
                    letterSpacing: '0.08em', 
                    textTransform: 'uppercase', 
                    cursor: 'pointer',
                    fontWeight: 700,
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, #ff6eb4 0%, #c2185b 100%)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 110, 180, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#1a1a1a';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(0, 0, 0, 0.15)';
                  }}
                >
                  Add to Inquiry Cart
                </button>

                {/* WhatsApp Button */}
                <button 
                  onClick={handleWhatsAppInquiry}
                  className="font-body" 
                  style={{ 
                    width: '100%', 
                    padding: '18px 24px', 
                    background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)', 
                    color: '#fff', 
                    border: 'none', 
                    borderRadius: 10,
                    fontSize: 14, 
                    letterSpacing: '0.08em', 
                    textTransform: 'uppercase', 
                    cursor: 'pointer',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 14px rgba(37, 211, 102, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(37, 211, 102, 0.3)';
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff">
                    <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  Send Inquiry on WhatsApp
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Size Guide Modal */}
      {showSizeGuide && product.sizeGuideImage && (
        <div 
          onClick={() => setShowSizeGuide(false)}
          style={{ 
            position: 'fixed', 
            inset: 0, 
            background: 'rgba(0,0,0,0.85)', 
            zIndex: 9999, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            padding: 20,
            backdropFilter: 'blur(4px)'
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            style={{ 
              position: 'relative', 
              maxWidth: 800, 
              maxHeight: '90vh', 
              background: '#fff', 
              borderRadius: 16, 
              overflow: 'auto',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
              padding: 40
            }}
          >
            <button
              onClick={() => setShowSizeGuide(false)}
              style={{ 
                position: 'absolute', 
                top: 20, 
                right: 20, 
                width: 40, 
                height: 40, 
                borderRadius: '50%', 
                background: 'rgba(0,0,0,0.7)', 
                border: 'none', 
                cursor: 'pointer', 
                fontSize: 24, 
                color: '#fff',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ×
            </button>
            
            {/* Size Guide Content */}
            <div>
              <h2 className="font-display" style={{ fontSize: 32, fontWeight: 600, color: '#1a1a1a', marginBottom: 8 }}>Size Guide</h2>
              <p className="font-body" style={{ fontSize: 14, color: '#666', marginBottom: 32 }}>Girls Apparel Size Chart</p>
              
              <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 24 }}>
                <thead>
                  <tr style={{ background: 'linear-gradient(135deg, #ff6eb4 0%, #c2185b 100%)', color: '#fff' }}>
                    <th className="font-body" style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600, fontSize: 13, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Age Group</th>
                    <th className="font-body" style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600, fontSize: 13, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Height (cm)</th>
                    <th className="font-body" style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600, fontSize: 13, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Chest (cm)</th>
                    <th className="font-body" style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600, fontSize: 13, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Waist (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#1a1a1a' }}>0-2 years</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>80-92</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>48-52</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>46-50</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #f0f0f0', background: '#fdf0f6' }}>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#1a1a1a' }}>2-4 years</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>92-104</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>52-56</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>50-54</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#1a1a1a' }}>4-6 years</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>104-116</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>56-60</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>54-58</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #f0f0f0', background: '#fdf0f6' }}>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#1a1a1a' }}>6-8 years</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>116-128</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>60-64</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>58-62</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#1a1a1a' }}>8-10 years</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>128-140</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>64-70</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>62-66</td>
                  </tr>
                  <tr style={{ background: '#fdf0f6' }}>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#1a1a1a' }}>10-12 years</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>140-152</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>70-76</td>
                    <td className="font-body" style={{ padding: '14px 16px', fontSize: 14, color: '#666' }}>66-70</td>
                  </tr>
                </tbody>
              </table>
              
              <div style={{ background: '#fff9fb', border: '1px solid #ffe4f0', borderRadius: 8, padding: 20 }}>
                <p className="font-body" style={{ fontSize: 13, color: '#666', lineHeight: 1.8, marginBottom: 10 }}>
                  <strong style={{ color: '#c2185b' }}>Note:</strong> All measurements are approximate and may vary by ±2cm. Our sets come in assorted sizes as packed by the brand.
                </p>
                <p className="font-body" style={{ fontSize: 13, color: '#666', lineHeight: 1.8 }}>
                  <strong style={{ color: '#c2185b' }}>Tip:</strong> When in doubt, we recommend sizing up for growing children.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      <style jsx>{`
        @media (max-width: 1200px) {
          div[style*="gridTemplateColumns: '1.2fr 0.8fr'"] {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </SiteShell>
  );
}
