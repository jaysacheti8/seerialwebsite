'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getHeroSlides } from '@/lib/adminData';
import { HERO_SLIDES } from '@/lib/demoData';

export default function HeroCarousel({ slides }) {
  const [data, setData] = useState(slides && slides.length ? slides : HERO_SLIDES);
  const [idx, setIdx] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 240]);

  useEffect(() => {
    async function fetchSlides() {
      const heroSlides = await getHeroSlides();
      if (heroSlides && heroSlides.length > 0) {
        setData(heroSlides);
      }
    }
    if (!slides || slides.length === 0) {
      fetchSlides();
    }
  }, [slides]);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % data.length), 4000);
    return () => clearInterval(t);
  }, [data.length]);

  const go = (d) => setIdx((i) => (i + d + data.length) % data.length);

  return (
    <section style={{ width: '100%', height: '90vh', overflow: 'hidden', position: 'relative', background: '#fdf0f6' }}>
      {data.map((slide, i) => (
        <div key={i} style={{ position: 'absolute', inset: 0, opacity: i === idx ? 1 : 0, transition: 'opacity 1s ease', pointerEvents: i === idx ? 'auto' : 'none' }}>
          <motion.div style={{ position: 'absolute', inset: 0, y }}>
            {slide.image ? (
              <Image src={slide.image} alt={slide.title} fill priority={i === 0} style={{ objectFit: 'cover', objectPosition: 'center' }} sizes="100vw" />
            ) : (
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #fce4ec 0%, #fdf0f6 50%, #fff9c4 100%)' }} />
            )}
          </motion.div>
          {/* Rich Dark to Light Gradient Overlay */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(194, 24, 91, 0.4) 0%, rgba(255, 110, 180, 0.2) 30%, rgba(255, 255, 255, 0.1) 60%, rgba(255,255,255,0.85) 100%)' }} />
        </div>
      ))}

      <motion.div
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        style={{ position: 'absolute', left: 0, right: 0, bottom: '14%', textAlign: 'center', padding: '0 20px', zIndex: 5 }}
      >
        <h1 className="font-display" style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontStyle: 'italic', fontWeight: 300, color: '#1a1a1a', textShadow: '0 2px 8px rgba(255,255,255,0.8)' }}>{data[idx].title}</h1>
        <Link href={data[idx].href || '#'} className="font-body hero-cta-btn" style={{ display: 'inline-block', marginTop: 20, background: 'linear-gradient(135deg, #fff 0%, #ffe4f0 100%)', color: '#1a1a1a', padding: '14px 36px', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', fontWeight: 500, border: '1px solid #ff6eb4', transition: 'all 0.3s ease' }}
        >{data[idx].cta || 'Browse Collection'}</Link>
      </motion.div>

      <button onClick={() => go(-1)} aria-label="prev" style={arrowStyle('left')} className="hero-arrow"><ChevronLeft size={20} /></button>
      <button onClick={() => go(1)} aria-label="next" style={arrowStyle('right')} className="hero-arrow"><ChevronRight size={20} /></button>

      <div style={{ position: 'absolute', bottom: 24, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 8, zIndex: 5 }}>
        {data.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} aria-label={`slide ${i + 1}`} style={{ width: 8, height: 8, borderRadius: '50%', border: 'none', cursor: 'pointer', background: i === idx ? '#ff6eb4' : 'rgba(255,110,180,0.3)' }} />
        ))}
      </div>
      <style>{`.hero-arrow:hover { background: #ff6eb4 !important; color: #fff !important; } .hero-cta-btn:hover { background: linear-gradient(135deg, #ff6eb4 0%, #c2185b 100%) !important; color: #fff !important; }`}</style>
    </section>
  );
}

function arrowStyle(side) {
  return {
    position: 'absolute', top: '50%', [side]: 20, transform: 'translateY(-50%)', width: 40, height: 40, borderRadius: '50%',
    background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,110,180,0.3)', color: '#1a1a1a', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease', zIndex: 6,
  };
}
