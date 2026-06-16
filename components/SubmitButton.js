'use client';

import { useRef, useState } from 'react';

/**
 * Animated submit button with paper-plane fly + success/error states.
 * Props: onClick (async fn that may throw), children (idle label), className, disabled, style
 */
export default function SubmitButton({ onClick, children, disabled, className = '', baseColor = '#ff6eb4', hoverColor = '#c2185b' }) {
  const [state, setState] = useState('idle'); // idle | sending | success | error
  const ref = useRef(null);

  const handle = async () => {
    if (state === 'sending' || disabled) return;
    setState('sending');
    try {
      await onClick?.();
      setState('success');
      setTimeout(() => setState('idle'), 2500);
    } catch (e) {
      setState('error');
      setTimeout(() => setState('idle'), 1200);
    }
  };

  const bg = state === 'success' ? '#4caf50' : state === 'error' ? '#ef4444' : baseColor;

  return (
    <button
      ref={ref}
      type="button"
      onClick={handle}
      disabled={disabled || state === 'sending'}
      className={`relative overflow-hidden font-body ${state === 'error' ? 'animate-shake' : ''} ${className}`}
      style={{
        background: bg, color: '#fff', border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
        letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: 12, transition: 'background 0.3s ease',
        opacity: disabled ? 0.5 : 1,
      }}
      onMouseEnter={(e) => { if (state === 'idle') e.currentTarget.style.background = hoverColor; }}
      onMouseLeave={(e) => { if (state === 'idle') e.currentTarget.style.background = baseColor; }}
    >
      {state === 'idle' && children}
      {state === 'sending' && (
        <span style={{ display: 'inline-flex', animation: 'planeFly 1.1s cubic-bezier(0.22,1,0.36,1) infinite' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M2 21l21-9L2 3v7l15 2-15 2z" /></svg>
        </span>
      )}
      {state === 'success' && '\u2713 Sent!'}
      {state === 'error' && 'Try again'}
    </button>
  );
}
