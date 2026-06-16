'use client';
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Package, Tags, Users, Inbox } from 'lucide-react';

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ products: 0, categories: 0, retailers: 0, inquiries: 0 });
  useEffect(() => {
    (async () => {
      try {
        const [p, c, u, i] = await Promise.all([
          getDocs(collection(db, 'products')),
          getDocs(collection(db, 'categories')),
          getDocs(collection(db, 'users')),
          getDocs(collection(db, 'inquiries')),
        ]);
        setCounts({ products: p.size, categories: c.size, retailers: u.docs.filter((d) => d.data().role === 'retailer').length, inquiries: i.size });
      } catch (e) { console.error(e); }
    })();
  }, []);

  const cards = [
    { label: 'Products', value: counts.products, icon: Package, href: '/admin/products' },
    { label: 'Categories', value: counts.categories, icon: Tags, href: '/admin/categories' },
    { label: 'Retailers', value: counts.retailers, icon: Users, href: '/admin/retailers' },
    { label: 'Inquiries', value: counts.inquiries, icon: Inbox, href: '/admin/inquiries' },
  ];

  return (
    <div>
      <h1 className="font-display" style={{ fontSize: 34, fontWeight: 300, color: '#1a1a1a' }}>Dashboard</h1>
      <p className="font-body" style={{ fontSize: 13, color: '#999', marginBottom: 28 }}>Welcome to the Seerial Apparel admin portal.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
        {cards.map(({ label, value, icon: Icon, href }) => (
          <Link key={label} href={href} style={{ background: '#faf9f7', border: '1px solid #f0f0f0', borderRadius: 8, padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="font-body" style={{ fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#999' }}>{label}</span>
              <Icon size={18} color="#ff6eb4" />
            </div>
            <div className="font-display" style={{ fontSize: 40, color: '#1a1a1a', marginTop: 8 }}>{value}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
