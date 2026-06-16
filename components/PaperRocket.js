'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function PaperRocket({ trigger, startPosition }) {
  const [show, setShow] = useState(false);
  const [key, setKey] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    console.log('🚀 PaperRocket trigger:', trigger, 'position:', startPosition);
    if (trigger > 0 && startPosition) {
      setPosition(startPosition);
      setShow(true);
      setKey(prev => prev + 1);
      
      // Hide and return to box after animation completes
      setTimeout(() => {
        setShow(false);
      }, 4000);
    }
  }, [trigger, startPosition]);

  if (!show || !position.x) return null;

  // Infinity (∞) pattern path - figure 8
  const infinityPath = {
    x: [
      0,        // Start at button
      100,      // Right loop start
      150,      // Right peak
      100,      // Right loop down
      0,        // Center crossing
      -100,     // Left loop start
      -150,     // Left peak
      -100,     // Left loop down
      0         // Return to button
    ],
    y: [
      0,        // Start
      -80,      // Up right
      -120,     // Peak right
      -80,      // Down right
      0,        // Center
      -80,      // Up left
      -120,     // Peak left
      -80,      // Down left
      0         // Return to start
    ]
  };

  return (
    <AnimatePresence>
      <motion.div
        key={key}
        style={{
          position: 'fixed',
          left: position.x,
          top: position.y,
          zIndex: 99999,
          pointerEvents: 'none'
        }}
        initial={{ scale: 0, rotate: 0, opacity: 0 }}
        animate={{
          x: infinityPath.x,
          y: infinityPath.y,
          rotate: [0, 45, 90, 135, 180, 225, 270, 315, 360],
          scale: [0, 1, 1.2, 1, 1, 1, 1.2, 1, 0],
          opacity: [0, 1, 1, 1, 1, 1, 1, 1, 0]
        }}
        exit={{ opacity: 0, scale: 0 }}
        transition={{ duration: 4, ease: 'easeInOut' }}
      >
        {/* White Paper Rocket */}
        <svg width="60" height="60" viewBox="0 0 100 100">
          <defs>
            <filter id="whiteGlow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Main rocket body - White */}
          <path 
            d="M50 10 L60 40 L90 50 L60 60 L50 90 L40 60 L10 50 L40 40 Z" 
            fill="#ffffff" 
            stroke="#e0e0e0" 
            strokeWidth="2" 
            filter="url(#whiteGlow)" 
          />
          
          {/* Center circle - Light gray */}
          <circle cx="50" cy="50" r="12" fill="#f5f5f5" stroke="#d0d0d0" strokeWidth="2" />
          
          {/* Rocket flames - White */}
          <path d="M45 50 L25 70" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
          <path d="M55 50 L75 70" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
          
          {/* Sparkles around rocket - White with glow */}
          <motion.circle 
            cx="30" cy="30" r="3" fill="#ffffff" 
            animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.5, 1] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
          <motion.circle 
            cx="70" cy="30" r="3" fill="#ffffff" 
            animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.5, 1] }}
            transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
          />
          <motion.circle 
            cx="50" cy="15" r="2" fill="#ffffff" 
            animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.3, 1] }}
            transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
          />
        </svg>
      </motion.div>
    </AnimatePresence>
  );
}
