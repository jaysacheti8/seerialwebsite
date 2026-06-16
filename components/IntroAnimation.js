'use client';
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const FAIRY = (
  <img
    src="/images/fairy.jpg"
    alt="Seerial fairy"
    style={{
      width: 180,
      height: 'auto',
      objectFit: 'contain',
      mixBlendMode: 'multiply',
      filter: 'drop-shadow(0 10px 28px rgba(255,110,180,0.45))',
    }}
  />
);

const BURST = (
  <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
    {Array.from({ length: 8 }).map((_, i) => {
      const ang = (i * Math.PI) / 4;
      const x = 80 + Math.cos(ang) * 60;
      const y = 80 + Math.sin(ang) * 60;
      const color = i % 2 === 0 ? '#ffd700' : '#ff6eb4';
      return (
        <g key={i}>
          <line x1="80" y1="80" x2={x} y2={y} stroke={color} strokeWidth="1.5" />
          <circle cx={x} cy={y} r="3" fill={color} />
        </g>
      );
    })}
  </svg>
);

export default function IntroAnimation() {
  const [show, setShow] = useState(false);
  const [fade, setFade] = useState(false);
  const router = useRouter();
  const text = 'SEERIAL APPAREL';

  useEffect(() => {
    let alreadyShown = false;
    try { alreadyShown = !!sessionStorage.getItem('intro_shown'); } catch (e) { /* ignore */ }
    if (alreadyShown) return;
    try { sessionStorage.setItem('intro_shown', 'true'); } catch (e) { /* ignore */ }
    setShow(true);
  }, []);

  // Always schedule hide timers whenever the intro is showing.
  useEffect(() => {
    if (!show) return;
    const lettersEnd = 1.0 + text.length * 0.07;
    const fadeT = setTimeout(() => setFade(true), (lettersEnd + 0.8) * 1000);
    const doneT = setTimeout(() => setShow(false), (lettersEnd + 1.5) * 1000);
    return () => { clearTimeout(fadeT); clearTimeout(doneT); };
  }, [show, text.length]);

  if (!show) return null;

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999, background: '#ffffff',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        opacity: fade ? 0 : 1, transition: 'opacity 0.7s ease', pointerEvents: fade ? 'none' : 'auto',
      }}
    >
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 180 }}>
        <div style={{ position: 'absolute', animation: 'burstIn 0.5s ease-out 0.7s both' }}>{BURST}</div>
        <div style={{ position: 'relative', animation: 'fairyRise 0.9s cubic-bezier(0.22,1,0.36,1) both' }}>{FAIRY}</div>
      </div>
      <div style={{ marginTop: 28, display: 'flex' }}>
        {text.split('').map((ch, i) => (
          <span
            key={i}
            className="font-display"
            style={{
              fontSize: 40, fontWeight: 300, letterSpacing: '0.3em', color: '#1a1a1a',
              textTransform: 'uppercase', opacity: 0,
              animation: `charIn 0.5s ease forwards`, animationDelay: `${1.0 + i * 0.07}s`,
              minWidth: ch === ' ' ? '0.4em' : 'auto',
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </div>
      <div
        className="font-body"
        style={{
          marginTop: 18, fontSize: 10, letterSpacing: '0.45em', color: '#ff6eb4', textTransform: 'uppercase',
          opacity: 0, animation: 'tagUp 0.5s ease forwards', animationDelay: '2.3s',
        }}
      >
        {'Wholesale Portal \u00B7 Premium Girls Wear \u00B7 India'}
      </div>
    </div>
  );
}
