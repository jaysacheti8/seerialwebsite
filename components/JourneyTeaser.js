'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

function useCountUp(target, run) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    const m = String(target).match(/([\d.]+)/);
    const num = m ? parseFloat(m[1]) : 0;
    let start = 0;
    const dur = 1400;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(num * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  const prefix = String(target).match(/^\D*/)?.[0] || '';
  const suffix = String(target).match(/\D*$/)?.[0] || '';
  const isFloat = String(target).includes('.');
  return `${prefix}${isFloat ? val.toFixed(0) : Math.round(val)}${suffix}`;
}

export default function JourneyTeaser({ stats, milestones }) {
  const ref = useRef(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { setRun(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const s1 = useCountUp(stats?.productsSold || '+5 Cr', run);
  const s2 = useCountUp(stats?.retailersTiedUp || '500+', run);
  const s3 = useCountUp(stats?.citiesReached || '120+', run);

  return (
    <section ref={ref} style={{ background: '#fdf0f6', padding: '80px 20px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 60, alignItems: 'center' }}>
        <div>
          <div className="font-body" style={{ fontSize: 9, letterSpacing: '0.45em', color: '#ff6eb4', textTransform: 'uppercase' }}>Est. 2016 · Mumbai, India</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(34px, 4vw, 52px)', fontWeight: 300, color: '#1a1a1a', lineHeight: 1.1, marginTop: 14 }}>A Story Stitched in <span style={{ color: '#ffd700', fontStyle: 'italic' }}>Pink &amp; Gold</span></h2>
          <p className="font-body" style={{ fontSize: 14, lineHeight: 1.9, color: '#666', marginTop: 18 }}>From a small Mumbai atelier to 500+ retail partners across India, Seerial Apparel has been crafting premium girls wear with love since 2016.</p>
          <div style={{ display: 'flex', gap: 40, marginTop: 28 }}>
            {[[s1, 'Products Sold'], [s2, 'Retail Partners'], [s3, 'Cities Reached']].map(([v, l]) => (
              <div key={l}>
                <div className="font-display" style={{ fontSize: 'clamp(32px, 4vw, 48px)', color: '#ff6eb4' }}>{v}</div>
                <div className="font-body" style={{ fontSize: 10, letterSpacing: '0.2em', color: '#999', textTransform: 'uppercase' }}>{l}</div>
              </div>
            ))}
          </div>
          <Link href="/our-journey" className="font-body" style={{ display: 'inline-block', marginTop: 30, border: '1px solid #1a1a1a', padding: '12px 28px', fontSize: 11, letterSpacing: '0.15em', color: '#1a1a1a', textTransform: 'uppercase' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#ff6eb4'; e.currentTarget.style.borderColor = '#ff6eb4'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#1a1a1a'; e.currentTarget.style.color = '#1a1a1a'; }}
          >Read Our Story →</Link>
        </div>
        <div style={{ borderLeft: '1px solid rgba(255,110,180,0.3)', paddingLeft: 30, position: 'relative' }}>
          {(milestones || []).slice(0, 4).map((m, idx) => (
            <motion.div 
              key={m.id} 
              style={{ marginBottom: 26, position: 'relative' }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              {/* Animated dot with pulse effect */}
              <motion.div 
                style={{ position: 'absolute', left: -36, top: 4, width: 9, height: 9, borderRadius: '50%', background: '#ff6eb4' }}
                animate={{ 
                  scale: [1, 1.3, 1],
                  boxShadow: [
                    '0 0 0 0 rgba(255, 110, 180, 0.7)',
                    '0 0 0 8px rgba(255, 110, 180, 0)',
                    '0 0 0 0 rgba(255, 110, 180, 0)'
                  ]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  delay: idx * 0.4,
                  ease: "easeInOut"
                }}
              />
              <div className="font-body" style={{ fontSize: 11, letterSpacing: '0.2em', color: '#ff6eb4', fontWeight: 600 }}>{m.year}</div>
              <div className="font-display" style={{ fontSize: 22, color: '#1a1a1a' }}>{m.title}</div>
              <p className="font-body" style={{ fontSize: 12, color: '#777', marginTop: 4 }}>{m.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

