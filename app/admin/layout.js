'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { LayoutDashboard, Package, Tags, Users, Inbox, Milestone, FileText, ClipboardList, LogOut, Image, Type } from 'lucide-react';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: Tags },
  { href: '/admin/hero-manager', label: 'Hero Carousel', icon: Image },
  { href: '/admin/marquee-editor', label: 'Marquee Text', icon: Type },
  { href: '/admin/retailers', label: 'Retailers', icon: Users },
  { href: '/admin/inquiries', label: 'Inquiries', icon: Inbox },
  { href: '/admin/journey', label: 'Journey', icon: Milestone },
  { href: '/admin/info', label: 'Info Pages', icon: FileText },
  { href: '/admin/order-form', label: 'Order Form', icon: ClipboardList },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAdmin, loading, logout, user } = useAuth();
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (!loading && !isLoginPage && !isAdmin) {
      router.replace('/admin/login');
    }
  }, [loading, isAdmin, isLoginPage, router]);

  if (isLoginPage) return <>{children}</>;

  if (loading) {
    return <div className="font-body" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>Loading…</div>;
  }
  if (!isAdmin) {
    return <div className="font-body" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>Redirecting…</div>;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#fff' }}>
      <aside style={{ width: 240, background: '#faf9f7', borderRight: '1px solid #f0f0f0', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh' }}>
        <div className="font-display" style={{ fontSize: 20, letterSpacing: '0.2em', padding: '24px 20px', color: '#1a1a1a', textTransform: 'uppercase' }}>Seerial</div>
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} className="font-body" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 20px', fontSize: 13, color: active ? '#ff6eb4' : '#555', background: active ? '#fdf0f6' : 'transparent', borderLeft: active ? '3px solid #ff6eb4' : '3px solid transparent' }}>
                <Icon size={16} /> {label}
              </Link>
            );
          })}
        </nav>
        <button onClick={() => { logout(); router.replace('/admin/login'); }} className="font-body" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '16px 20px', fontSize: 13, color: '#999', borderTop: '1px solid #f0f0f0' }}><LogOut size={16} /> Logout</button>
      </aside>
      <main style={{ flex: 1, padding: 32, overflowX: 'hidden' }}>{children}</main>
    </div>
  );
}
