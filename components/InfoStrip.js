'use client';

import { Truck, ShieldCheck, Sparkles, Headphones } from 'lucide-react';

const ITEMS = [
  { icon: Truck, title: 'Pan-India Dispatch', sub: 'Shipped in 3\u20135 business days' },
  { icon: ShieldCheck, title: 'Quality Assured', sub: 'Premium fabrics, perfect finish' },
  { icon: Sparkles, title: 'Sets Only', sub: 'Assorted size mix as packed' },
  { icon: Headphones, title: 'Dedicated Support', sub: 'WhatsApp us anytime' },
];

export default function InfoStrip() {
  return (
    <section style={{ borderTop: '1px solid #f0f0f0', padding: '28px 20px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
        {ITEMS.map(({ icon: Icon, title, sub }) => (
          <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#ff6eb4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={18} color="#fff" />
            </div>
            <div>
              <div className="font-body" style={{ fontSize: 12, fontWeight: 500, color: '#1a1a1a' }}>{title}</div>
              <div className="font-body" style={{ fontSize: 11, color: '#999' }}>{sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
