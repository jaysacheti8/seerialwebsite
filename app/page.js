'use client';

import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import HeroCarousel from '@/components/HeroCarousel';
import Marquee from '@/components/Marquee';
import CategoryShowcase from '@/components/CategoryShowcase';
import JourneyTeaser from '@/components/JourneyTeaser';
import InfoStrip from '@/components/InfoStrip';
import InfiniteSlider from '@/components/InfiniteSlider';
import ReviewSection from '@/components/ReviewSection';
import FloralDecoration from '@/components/FloralDecoration';
import ArtisticHeading from '@/components/ArtisticHeading';
import { useCategories, useProducts, useJourney } from '@/lib/useData';

function App() {
  const { data: categories } = useCategories();
  const { data: products } = useProducts();
  const { stats, milestones } = useJourney();

  const row1Products = products.slice(0, 6);
  const row2Products = products.slice(6, 12).length ? products.slice(6, 12) : products.slice(0, 6);

  return (
    <SiteShell>
      <HeroCarousel />
      <Marquee />
      
      {/* Category Showcase with Floral Decorations */}
      <div style={{ position: 'relative', padding: '80px 20px', background: '#fdf0f6' }}>
        <FloralDecoration position="top-right" size={180} />
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <ArtisticHeading showFlowers={true}>Shop by Category</ArtisticHeading>
        </div>
        <CategoryShowcase categories={categories} />
      </div>

      {/* New Arrivals - 2 Part Infinite Slider */}
      <section style={{ padding: '80px 0 64px', position: 'relative', background: '#fdf0f6' }}>
        <FloralDecoration position="top-left" size={160} />
        <FloralDecoration position="bottom-right" size={200} />
        
        <div style={{ textAlign: 'center', marginBottom: 50, padding: '0 20px' }}>
          <ArtisticHeading showFlowers={true}>New Arrivals</ArtisticHeading>
          <span className="font-display" style={{ fontSize: 18, fontStyle: 'italic', color: '#999', marginTop: 10, display: 'block' }}>latest from our collection</span>
        </div>
        
        {/* Row 1 - Sliding Left */}
        <div style={{ marginBottom: 32 }}>
          <InfiniteSlider products={row1Products} direction="left" speed={40} />
        </div>
        
        {/* Row 2 - Sliding Right */}
        <div>
          <InfiniteSlider products={row2Products} direction="right" speed={45} />
        </div>
        
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <Link href="/collections/dresses" className="font-body" style={{ display: 'inline-block', background: 'linear-gradient(135deg, #ff6eb4 0%, #c2185b 100%)', color: '#fff', padding: '14px 32px', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 500, borderRadius: 4, transition: 'transform 0.2s ease' }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >View All Collection →</Link>
        </div>
      </section>

      <JourneyTeaser stats={stats} milestones={milestones} />
      
      {/* Review Section with Floral Decorations */}
      <div style={{ position: 'relative', background: '#fdf0f6' }}>
        <FloralDecoration position="top-left" size={220} />
        <ReviewSection />
      </div>
      
      <InfoStrip />
    </SiteShell>
  );
}

export default App;
