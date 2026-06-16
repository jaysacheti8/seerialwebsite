'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ShoppingCart, User, Menu, X, ChevronDown } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { useCart } from '@/lib/CartContext';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Header() {
  const { user, isAdmin } = useAuth();
  const { items } = useCart();
  const [menu, setMenu] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const router = useRouter();

  const handleProfileClick = () => {
    if (isAdmin) {
      router.push('/admin');
    } else {
      router.push('/login');
    }
  };

  const collections = [
    { name: 'Dresses', slug: 'dresses' },
    { name: 'Tops & Shirts', slug: 'tops' },
    { name: 'Bottoms & Skirts', slug: 'bottoms' },
    { name: 'Festive Sets', slug: 'festive-sets' },
    { name: 'Co-ord Sets', slug: 'co-ord-sets' },
  ];

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(255, 255, 255, 0.98)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(255, 110, 180, 0.1)' }}>
      {/* Top Bar with Logo, Brand Name, and Profile */}
      <div style={{ padding: '10px 20px', borderBottom: '1px solid rgba(255, 110, 180, 0.1)' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Fairy Logo - Left */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: '20px' }}>
            <img 
              src="/logo.png"
              alt="Seerial Apparel" 
              width="60" 
              height="60"
              style={{ filter: 'drop-shadow(0 2px 6px rgba(255, 110, 180, 0.3))' }}
            />
          </Link>

          {/* Brand Name - Center */}
          <Link href="/" className="font-display" style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 600, color: '#1a1a1a', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            SEERIAL APPAREL
          </Link>

          {/* Icons - Right */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <button onClick={() => router.push('/cart')} style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', color: '#1a1a1a' }}>
              <ShoppingCart size={22} />
              {items.length > 0 && (
                <span style={{ position: 'absolute', top: -8, right: -8, background: '#ff6eb4', color: '#fff', borderRadius: '50%', width: 18, height: 18, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                  {items.length}
                </span>
              )}
            </button>
            <button onClick={handleProfileClick} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1a1a1a' }}>
              <User size={22} />
            </button>
            <button onClick={() => setMenu(!menu)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: '#1a1a1a' }} className="mobile-menu-btn">
              {menu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav style={{ padding: '8px 20px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <ul className="font-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, listStyle: 'none', fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>
            <li><Link href="/" style={{ color: '#1a1a1a', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ff6eb4'} onMouseLeave={(e) => e.currentTarget.style.color = '#1a1a1a'}>Home</Link></li>
            <li><Link href="/collections/dresses" style={{ color: '#1a1a1a', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ff6eb4'} onMouseLeave={(e) => e.currentTarget.style.color = '#1a1a1a'}>New Arrivals</Link></li>
            <li 
              style={{ position: 'relative', cursor: 'pointer' }}
              onMouseEnter={() => setCollectionsOpen(true)}
              onMouseLeave={() => setCollectionsOpen(false)}
            >
              <span style={{ color: '#1a1a1a', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: 4 }}>
                Collections <ChevronDown size={14} />
              </span>
              {collectionsOpen && (
                <div style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: 8, background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderRadius: 8, padding: '12px 0', minWidth: 180, zIndex: 1000 }}>
                  {collections.map(col => (
                    <Link 
                      key={col.slug}
                      href={`/collections/${col.slug}`}
                      style={{ display: 'block', padding: '10px 20px', color: '#1a1a1a', fontSize: 12, transition: 'all 0.2s' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#fdf0f6'; e.currentTarget.style.color = '#ff6eb4'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#1a1a1a'; }}
                    >
                      {col.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <li><Link href="/our-journey" style={{ color: '#1a1a1a', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ff6eb4'} onMouseLeave={(e) => e.currentTarget.style.color = '#1a1a1a'}>Our Journey</Link></li>
            <li><Link href="/contact" style={{ color: '#1a1a1a', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ff6eb4'} onMouseLeave={(e) => e.currentTarget.style.color = '#1a1a1a'}>Contact</Link></li>
          </ul>
        </div>
      </nav>

      <style jsx>{`
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block !important;
          }
          nav ul {
            display: ${menu ? 'flex' : 'none'} !important;
            flex-direction: column !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </header>
  );
}
