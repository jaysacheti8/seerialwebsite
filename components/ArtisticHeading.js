'use client';

import { motion } from 'framer-motion';
import FloralDecoration from './FloralDecoration';

export default function ArtisticHeading({ children, showFlowers = true }) {
  return (
    <div style={{ position: 'relative', display: 'inline-block', margin: '0 auto' }}>
      {showFlowers && (
        <>
          <div style={{ position: 'absolute', top: -30, left: -40, transform: 'scale(0.6)' }}>
            <FloralDecoration position="top-left" size={80} />
          </div>
          <div style={{ position: 'absolute', top: -30, right: -40, transform: 'scale(0.6)' }}>
            <FloralDecoration position="top-right" size={80} />
          </div>
        </>
      )}
      <motion.h2
        className="font-display"
        style={{
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 700,
          color: '#ff6eb4',
          textAlign: 'center',
          position: 'relative',
          letterSpacing: '0.05em',
          textShadow: '0 2px 4px rgba(255, 110, 180, 0.3)',
        }}
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {children}
        <svg style={{ position: 'absolute', left: 0, bottom: -10, width: '100%', height: 20 }} viewBox="0 0 500 20" preserveAspectRatio="none">
          <motion.path
            d="M0,10 Q50,5 100,10 T200,10 T300,10 T400,10 T500,10 L500,20 L0,20 Z"
            fill="#ff6eb4"
            opacity="0.3"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          />
          <motion.path
            d="M0,10 Q25,15 50,10 Q75,5 100,10 Q125,15 150,10 Q175,5 200,10 Q225,15 250,10 Q275,5 300,10 Q325,15 350,10 Q375,5 400,10 Q425,15 450,10 Q475,5 500,10 L500,30 L0,30 Z"
            fill="url(#drip-gradient)"
            opacity="0.5"
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 0.5 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
          <defs>
            <linearGradient id="drip-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ff6eb4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ffc0e0" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </motion.h2>
    </div>
  );
}
