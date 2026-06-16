'use client';

import { useState } from 'react';
import SiteShell from '@/components/SiteShell';
import ProductCard from '@/components/ProductCard';
import RealisticFilters from '@/components/RealisticFilters';
import { useProducts } from '@/lib/useData';

const CAT_NAMES = {
  dresses: 'Dresses', tops: 'Tops & Shirts', bottoms: 'Bottoms & Skirts', 'festive-sets': 'Festive Sets', 'co-ord-sets': 'Co-ord Sets',
};

export default function CollectionPage({ params }) {
  const slug = params.category;
  const { data: products } = useProducts(slug);
  const name = CAT_NAMES[slug] || slug;
  const [sortBy, setSortBy] = useState('newest');

  // Sort products
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'price-low') return (a.pricePerSet || 0) - (b.pricePerSet || 0);
    if (sortBy === 'price-high') return (b.pricePerSet || 0) - (a.pricePerSet || 0);
    return 0; // newest (default order)
  });

  return (
    <SiteShell>
      <div style={{ padding: '40px 20px 12px', maxWidth: 1400, margin: '0 auto' }}>
        <h1 className="font-display" style={{ fontSize: 'clamp(32px,4vw,42px)', fontWeight: 300, color: '#1a1a1a' }}>{name}</h1>
        <p className="font-body" style={{ fontSize: 12, color: '#999' }}>{products.length} products</p>
      </div>
      
      <RealisticFilters onFilterChange={(filters) => console.log(filters)} />
      
      <div style={{ borderBottom: '1px solid #f0f0f0', padding: '14px 20px', background: '#fafafa' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12 }}>
          <label className="font-body" style={{ fontSize: 12, color: '#666' }}>Sort by:</label>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="font-body" 
            style={{ fontSize: 12, color: '#444', border: '1px solid #e0e0e0', borderRadius: 6, padding: '8px 10px', outline: 'none', background: '#fff' }}
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>
      
      <div style={{ padding: '40px 20px', maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
          {sortedProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
        {!products.length && <p className="font-body" style={{ color: '#999', textAlign: 'center', padding: 60 }}>No products in this collection yet.</p>}
      </div>
    </SiteShell>
  );
}
