'use client';

import { useEffect, useState } from 'react';
import { getMarqueeText } from '@/lib/adminData';

export default function Marquee() {
  const [text, setText] = useState('REGISTER FREE TO BROWSE PRICES · PREMIUM GIRLS WEAR · NEW ARRIVALS 2025 · SETS ONLY · MUMBAI, INDIA · 500+ RETAIL PARTNERS · 100+ CITIES');

  useEffect(() => {
    async function fetchText() {
      const marqueeText = await getMarqueeText();
      setText(marqueeText);
    }
    fetchText();
  }, []);

  // Repeat text 3 times for seamless scrolling
  const repeatedText = `${text}   ${text}   ${text}`;

  return (
    <div style={{ background: '#ff6eb4', color: '#fff', padding: '12px 0', overflow: 'hidden', position: 'relative' }}>
      <div style={{ display: 'flex', whiteSpace: 'pre', animation: 'marquee 30s linear infinite' }}>
        <span className="font-body" style={{ fontSize: 11, letterSpacing: '0.2em', fontWeight: 600 }}>{repeatedText}</span>
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </div>
  );
}
