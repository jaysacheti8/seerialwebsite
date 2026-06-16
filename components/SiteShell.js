'use client';

import { useState, createContext, useContext } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import CuteParticles from '@/components/CuteParticles';

const ParticlesContext = createContext();

export const useParticles = () => useContext(ParticlesContext);

export default function SiteShell({ children }) {
  const [particlesTrigger, setParticlesTrigger] = useState(0);
  const [particlesPosition, setParticlesPosition] = useState({ x: 0, y: 0 });

  const triggerParticles = (event) => {
    if (event && event.target) {
      const rect = event.target.getBoundingClientRect();
      setParticlesPosition({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      });
    }
    setParticlesTrigger(prev => prev + 1);
  };

  return (
    <ParticlesContext.Provider value={{ triggerParticles }}>
      <Header />
      <main style={{ minHeight: '50vh', background: '#fdf0f6' }}>{children}</main>
      <Footer />
      <WhatsAppFloat />
      <CuteParticles trigger={particlesTrigger} startPosition={particlesPosition} />
    </ParticlesContext.Provider>
  );
}

// Keep the old exports for backward compatibility
export const useRocket = useParticles;
