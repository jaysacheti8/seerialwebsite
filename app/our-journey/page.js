'use client';

import SiteShell from '@/components/SiteShell';
import { useJourney } from '@/lib/useData';

export default function JourneyPage() {
  const { milestones, stats } = useJourney();
  return (
    <SiteShell>
      <div style={{ background: '#fdf0f6', padding: '70px 20px', textAlign: 'center' }}>
        <div className="font-body" style={{ fontSize: 9, letterSpacing: '0.45em', color: '#ff6eb4', textTransform: 'uppercase' }}>Est. 2016 · Mumbai, India</div>
        <h1 className="font-display" style={{ fontSize: 'clamp(36px,5vw,56px)', fontWeight: 300, color: '#1a1a1a', marginTop: 10 }}>A Story Stitched in <span style={{ fontStyle: 'italic', color: '#ffd700' }}>Pink &amp; Gold</span></h1>
        <p className="font-body" style={{ fontSize: 14, color: '#666', maxWidth: 640, margin: '16px auto 0', lineHeight: 1.9 }}>What began as a small Mumbai atelier in 2016 has blossomed into one of India&apos;s most-loved premium girls wear wholesale brands, trusted by 500+ retail partners across 120+ cities.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 50, marginTop: 36, flexWrap: 'wrap' }}>
          {[[stats.productsSold, 'Products Sold'], [stats.retailersTiedUp, 'Retail Partners'], [stats.citiesReached, 'Cities Reached']].map(([v, l]) => (
            <div key={l}>
              <div className="font-display" style={{ fontSize: 48, color: '#ff6eb4' }}>{v}</div>
              <div className="font-body" style={{ fontSize: 10, letterSpacing: '0.2em', color: '#999', textTransform: 'uppercase' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '60px 20px' }}>
        <div style={{ borderLeft: '1px solid rgba(255,110,180,0.3)', paddingLeft: 36 }}>
          {milestones.map((m) => (
            <div key={m.id} style={{ marginBottom: 40, position: 'relative' }}>
              <div style={{ position: 'absolute', left: -42, top: 6, width: 11, height: 11, borderRadius: '50%', background: '#ff6eb4' }} />
              <div className="font-body" style={{ fontSize: 12, letterSpacing: '0.2em', color: '#ff6eb4' }}>{m.year}</div>
              <div className="font-display" style={{ fontSize: 28, color: '#1a1a1a' }}>{m.title}</div>
              <p className="font-body" style={{ fontSize: 14, color: '#666', marginTop: 6, lineHeight: 1.8 }}>{m.description}</p>
            </div>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
