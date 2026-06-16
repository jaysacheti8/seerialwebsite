'use client';

import { motion } from 'framer-motion';

export default function FloralDecoration({ position = 'top-left', size = 150, color = '#ff6eb4' }) {
  const positions = {
    'top-left': { top: -50, left: -50, rotate: -15 },
    'top-right': { top: -30, right: -30, rotate: 25 },
    'bottom-left': { bottom: -40, left: -40, rotate: 15 },
    'bottom-right': { bottom: -50, right: -50, rotate: -20 },
  };

  const pos = positions[position] || positions['top-left'];

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{
        position: 'absolute',
        ...pos,
        pointerEvents: 'none',
        opacity: 0.08,
        zIndex: 0,
      }}
      animate={{ rotate: [pos.rotate, pos.rotate + 10, pos.rotate] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Center */}
      <circle cx="100" cy="100" r="15" fill={color} />
      
      {/* Main petals */}
      <ellipse cx="100" cy="50" rx="25" ry="40" fill={color} opacity="0.8" />
      <ellipse cx="150" cy="100" rx="40" ry="25" fill={color} opacity="0.8" />
      <ellipse cx="100" cy="150" rx="25" ry="40" fill={color} opacity="0.8" />
      <ellipse cx="50" cy="100" rx="40" ry="25" fill={color} opacity="0.8" />
      
      {/* Secondary petals */}
      <ellipse cx="70" cy="70" rx="22" ry="35" fill={color} opacity="0.6" transform="rotate(-45 70 70)" />
      <ellipse cx="130" cy="70" rx="22" ry="35" fill={color} opacity="0.6" transform="rotate(45 130 70)" />
      <ellipse cx="130" cy="130" rx="22" ry="35" fill={color} opacity="0.6" transform="rotate(135 130 130)" />
      <ellipse cx="70" cy="130" rx="22" ry="35" fill={color} opacity="0.6" transform="rotate(-135 70 130)" />
    </motion.svg>
  );
}
