'use client';

import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

export default function InfiniteSlider({ products, direction = 'left', speed = 50 }) {
  // Duplicate products for seamless loop
  const duplicatedProducts = [...products, ...products, ...products];
  
  return (
    <div style={{ overflow: 'hidden', width: '100%', position: 'relative' }}>
      <motion.div
        style={{ display: 'flex', gap: 20 }}
        animate={{
          x: direction === 'left' ? ['0%', '-33.33%'] : ['-33.33%', '0%']
        }}
        transition={{
          x: {
            duration: speed,
            repeat: Infinity,
            ease: 'linear'
          }
        }}
      >
        {duplicatedProducts.map((product, idx) => (
          <div key={`${product.id}-${idx}`} style={{ minWidth: 280, maxWidth: 280 }}>
            <ProductCard product={product} index={idx} />
          </div>
        ))}
      </motion.div>
      {/* Gradient fade on edges */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: 100, height: '100%', background: 'linear-gradient(to right, rgba(253, 240, 246, 1), transparent)', pointerEvents: 'none', zIndex: 2 }} />
      <div style={{ position: 'absolute', top: 0, right: 0, width: 100, height: '100%', background: 'linear-gradient(to left, rgba(253, 240, 246, 1), transparent)', pointerEvents: 'none', zIndex: 2 }} />
    </div>
  );
}
