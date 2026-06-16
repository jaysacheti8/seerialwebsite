'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

function CatCard({ cat, big, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={big ? 'cat-featured' : 'cat-sm'}
      style={{ position: 'relative' }}
    >
      <Link href={`/collections/${cat.slug}`} className="cat-card" style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', display: 'block', height: '100%', width: '100%', border: '1px solid rgba(255,110,180,0.1)' }}>
        {cat.coverImageUrl ? (
          <Image src={cat.coverImageUrl} alt={cat.name} fill className="cat-img" style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }} sizes="(max-width:768px) 100vw, 50vw" />
        ) : (
          <div style={{ position: 'absolute', inset: 0, background: '#fdf0f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ff6eb4" strokeWidth="1"><path d="M6 3l3 3 3-3 3 3 3-3v18H6z" /></svg>
          </div>
        )}
        {/* White to Pink Gradient Overlay - for 2nd card */}
        {index === 1 ? (
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,228,240,0.7) 50%, rgba(255,110,180,0.3) 100%)', transition: 'opacity 0.3s ease' }} className="gradient-overlay" />
        ) : (
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(255,255,255,0.75), transparent 50%)' }} />
        )}
        <div className="font-display" style={{ position: 'absolute', bottom: 16, left: 18, fontSize: big ? 32 : 22, fontStyle: 'italic', fontWeight: 400, color: '#1a1a1a' }}>{cat.name}</div>
      </Link>
      
      {/* Decorative overlay image on 1st card - non-clickable */}
      {index === 0 && big && (
        <div style={{ position: 'absolute', top: '10%', right: '5%', width: 120, height: 120, pointerEvents: 'none', opacity: 0.3, zIndex: 10 }}>
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <motion.path
              fill="#ff6eb4"
              d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,73.1,42.2C64.8,55.2,53.8,66.6,40.3,73.8C26.8,81,10.8,83.9,-4.3,81.9C-19.4,79.9,-33.5,73,-45.8,63.5C-58.1,54,-68.6,41.9,-75.3,27.5C-82,13.1,-84.9,-3.6,-81.8,-18.5C-78.7,-33.4,-69.6,-46.5,-58.1,-54.3C-46.6,-62.1,-32.7,-64.6,-19.3,-71.1C-5.9,-77.6,7,-88.1,20.7,-90.8C34.4,-93.5,48.9,-88.4,44.7,-76.4Z"
              transform="translate(100 100)"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>
      )}
    </motion.div>
  );
}

export default function CategoryShowcase({ categories }) {
  const cats = categories || [];
  if (!cats.length) return null;
  const featured = cats[0];
  const rest = cats.slice(1, 5);
  return (
    <section style={{ padding: '56px 20px' }}>
      <h2 className="font-body" style={{ fontSize: 10, letterSpacing: '0.45em', color: '#999', textAlign: 'center', marginBottom: 36, textTransform: 'uppercase' }}>Shop by Category</h2>
      <div className="cat-grid" style={{ maxWidth: 1200, margin: '0 auto' }}>
        <CatCard cat={featured} big index={0} />
        {rest.map((c, i) => <CatCard key={c.id} cat={c} index={i + 1} />)}
      </div>
      <style>{`.cat-card:hover .cat-img { transform: scale(1.05); } .cat-card:hover .gradient-overlay { opacity: 0.5; }`}</style>
    </section>
  );
}
