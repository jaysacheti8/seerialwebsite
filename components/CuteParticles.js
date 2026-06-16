'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function CuteParticles({ trigger, startPosition }) {
  const [particles, setParticles] = useState([]);
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (trigger > 0 && startPosition) {
      // Generate 8-12 random particles (mix of hearts and stars)
      const newParticles = Array.from({ length: 10 }, (_, i) => ({
        id: `${key}-${i}`,
        type: i % 2 === 0 ? 'heart' : 'star',
        x: startPosition.x,
        y: startPosition.y,
        angle: (Math.random() * 360) * (Math.PI / 180),
        distance: 80 + Math.random() * 40,
        size: 16 + Math.random() * 12,
        delay: Math.random() * 0.1
      }));
      
      setParticles(newParticles);
      setKey(prev => prev + 1);
      
      // Clear particles after animation
      setTimeout(() => {
        setParticles([]);
      }, 1500);
    }
  }, [trigger, startPosition]);

  return (
    <AnimatePresence>
      {particles.map((particle) => {
        const endX = particle.x + Math.cos(particle.angle) * particle.distance;
        const endY = particle.y + Math.sin(particle.angle) * particle.distance;
        
        return (
          <motion.div
            key={particle.id}
            style={{
              position: 'fixed',
              left: particle.x,
              top: particle.y,
              zIndex: 99999,
              pointerEvents: 'none'
            }}
            initial={{ 
              x: 0, 
              y: 0, 
              scale: 0, 
              opacity: 0,
              rotate: 0
            }}
            animate={{ 
              x: endX - particle.x,
              y: endY - particle.y,
              scale: [0, 1.2, 1, 0],
              opacity: [0, 1, 1, 0],
              rotate: [0, 180, 360]
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ 
              duration: 1.2,
              delay: particle.delay,
              ease: 'easeOut'
            }}
          >
            {particle.type === 'heart' ? (
              <Heart 
                size={particle.size} 
                fill="#ff6eb4" 
                color="#ff6eb4"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(255, 110, 180, 0.6))' }}
              />
            ) : (
              <Sparkles 
                size={particle.size} 
                fill="#ffd700" 
                color="#ffd700"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(255, 215, 0, 0.6))' }}
              />
            )}
          </motion.div>
        );
      })}
    </AnimatePresence>
  );
}
