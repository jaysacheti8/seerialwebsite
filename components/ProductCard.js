'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useAuth } from '@/lib/AuthContext';
import { useCart } from '@/lib/CartContext';
import { useParticles } from '@/components/SiteShell';
import { formatINR } from '@/lib/format';

export default function ProductCard({ product, index = 0 }) {
  const { isRetailer } = useAuth();
  const { addItem } = useCart();
  const { triggerParticles } = useParticles() || {};
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem({ productId: product.id, productName: product.name, sets: quantity, pricePerSet: product.pricePerSet });
    if (triggerParticles) triggerParticles(e);
  };

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    setTilt({ x: x / 15, y: -y / 15 });
  };
  const reset = () => { setTilt({ x: 0, y: 0 }); setHover(false); };

  const img0 = product.images?.[0];
  const img1 = product.images?.[1];
  const slug = product.categorySlug || product.category;
  const tagBg = product.tag === 'BESTSELLER' ? '#ffd700' : '#ff6eb4';
  const tagColor = product.tag === 'BESTSELLER' ? '#1a1a1a' : '#fff';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.12 }}
      style={{ position: 'relative' }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={reset}
        style={{
          perspective: 800,
          transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          transformStyle: 'preserve-3d', transition: hover ? 'none' : 'transform 0.5s ease', cursor: 'pointer',
        }}
      >
        <Link href={`/collections/${slug}/${product.id}`}>
          <div style={{ position: 'relative', aspectRatio: '3 / 4', overflow: 'hidden', background: '#fdf0f6' }}>
            {img0 && <Image src={img0} alt={product.name} fill style={{ objectFit: 'cover' }} sizes="(max-width:768px) 100vw, 33vw" />}
            {img1 && <Image src={img1} alt="" fill style={{ objectFit: 'cover', opacity: hover ? 1 : 0, transition: 'opacity 0.4s ease' }} sizes="(max-width:768px) 100vw, 33vw" />}
            {product.tag ? (
              <span className="font-body" style={{ position: 'absolute', top: 0, left: 0, background: tagBg, color: tagColor, fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase', padding: '4px 12px' }}>{product.tag}</span>
            ) : null}
            {/* Quantity controls on hover */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: '#1a1a1a', color: '#fff', height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: hover ? 1 : 0, transform: hover ? 'translateY(0)' : 'translateY(52px)', transition: 'all 0.3s ease', padding: '0 12px' }}>
              <button
                onClick={(e) => { e.preventDefault(); if (quantity > 1) setQuantity(quantity - 1); }}
                style={{ background: 'transparent', border: '1px solid #fff', color: '#fff', width: 28, height: 28, fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
              >−</button>
              <span className="font-body" style={{ fontSize: 14, fontWeight: 500, minWidth: 30, textAlign: 'center', flexShrink: 0 }}>{quantity}</span>
              <button
                onClick={(e) => { e.preventDefault(); setQuantity(quantity + 1); }}
                style={{ background: 'transparent', border: '1px solid #fff', color: '#fff', width: 28, height: 28, fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
              >+</button>
              <button
                onClick={handleAddToCart}
                className="font-body hero-style-btn"
                style={{ background: 'linear-gradient(135deg, #fff 0%, #ffe4f0 100%)', border: '1px solid #ff6eb4', color: '#1a1a1a', padding: '8px 18px', fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', marginLeft: 8, fontWeight: 600, transition: 'all 0.3s ease', whiteSpace: 'nowrap' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'linear-gradient(135deg, #ff6eb4 0%, #c2185b 100%)'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'linear-gradient(135deg, #fff 0%, #ffe4f0 100%)'; e.currentTarget.style.color = '#1a1a1a'; }}
              >Add to Cart</button>
            </div>
          </div>
        </Link>
      </div>
      <div style={{ marginTop: 12 }}>
        <div className="font-body" style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 600 }}>{product.name}</div>
        <div style={{ marginTop: 6 }}>
          <div className="font-body" style={{ fontSize: 16, color: '#c2185b', fontWeight: 700 }}>{formatINR(product.pricePerSet)} / set</div>
        </div>
      </div>
    </motion.div>
  );
}
