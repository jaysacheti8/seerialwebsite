'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const REVIEWS = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'Absolutely stunning collection! The quality is exceptional and my customers love these dresses. Best wholesale partner for premium girls wear.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    date: 'March 2024'
  },
  {
    id: 2,
    name: 'Anjali Patel',
    location: 'Delhi',
    rating: 5,
    text: 'The festive collection is a game-changer! Orders keep coming in. Seerial Apparel has transformed my boutique business.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    date: 'February 2024'
  },
  {
    id: 3,
    name: 'Meera Reddy',
    location: 'Bangalore',
    rating: 5,
    text: 'Premium quality at wholesale prices! The designs are unique and the fabric quality is outstanding. Highly recommended for retailers.',
    image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&h=200&fit=crop',
    date: 'January 2024'
  }
];

export default function ReviewSection() {
  return (
    <section style={{ padding: '80px 20px', background: 'linear-gradient(135deg, #fdf0f6 0%, #ffe4f0 50%, #fdf0f6 100%)', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative background elements */}
      <div style={{ position: 'absolute', top: 20, left: '10%', width: 100, height: 100, borderRadius: '50%', background: 'rgba(255, 110, 180, 0.1)', filter: 'blur(40px)' }} />
      <div style={{ position: 'absolute', bottom: 40, right: '15%', width: 150, height: 150, borderRadius: '50%', background: 'rgba(194, 24, 91, 0.1)', filter: 'blur(50px)' }} />
      
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 60 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} fill="#ffd700" stroke="#ffd700" />
            ))}
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 300, color: '#1a1a1a', marginBottom: 12 }}>Loved by Retailers</h2>
          <p className="font-body" style={{ fontSize: 16, color: '#666', fontStyle: 'italic' }}>What our wholesale partners say about us</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              style={{
                background: '#fff',
                borderRadius: 16,
                padding: 28,
                position: 'relative',
                boxShadow: '0 4px 24px rgba(255, 110, 180, 0.12)',
                border: '1px solid rgba(255, 110, 180, 0.2)',
                transition: 'all 0.3s ease'
              }}
            >
              <Quote size={32} style={{ position: 'absolute', top: 20, right: 20, color: '#ffe4f0', opacity: 0.5 }} />
              
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{ position: 'relative', width: 56, height: 56, borderRadius: '50%', overflow: 'hidden', border: '3px solid #ff6eb4' }}>
                  <Image src={review.image} alt={review.name} fill style={{ objectFit: 'cover' }} sizes="56px" />
                </div>
                <div>
                  <div className="font-body" style={{ fontSize: 16, fontWeight: 600, color: '#1a1a1a' }}>{review.name}</div>
                  <div className="font-body" style={{ fontSize: 12, color: '#999' }}>{review.location}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="#ff6eb4" stroke="#ff6eb4" />
                ))}
              </div>

              <p className="font-body" style={{ fontSize: 14, lineHeight: 1.7, color: '#555', marginBottom: 16 }}>
                {review.text}
              </p>

              <div className="font-body" style={{ fontSize: 11, color: '#999', fontStyle: 'italic' }}>{review.date}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
