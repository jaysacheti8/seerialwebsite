'use client';

import Link from 'next/link';
import { Instagram, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(to bottom, #c2185b 0%, #ff6eb4 50%, #ffc0e0 100%)', color: '#fff', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative floral elements */}
      <svg className="floral-decoration top-left" width="200" height="200" viewBox="0 0 200 200" style={{ position: 'absolute', top: 20, left: 20, opacity: 0.1 }}>
        <circle cx="100" cy="100" r="20" fill="white" />
        <circle cx="100" cy="60" r="30" fill="white" />
        <circle cx="140" cy="100" r="30" fill="white" />
        <circle cx="100" cy="140" r="30" fill="white" />
        <circle cx="60" cy="100" r="30" fill="white" />
        <circle cx="75" cy="75" r="25" fill="white" />
        <circle cx="125" cy="75" r="25" fill="white" />
        <circle cx="125" cy="125" r="25" fill="white" />
        <circle cx="75" cy="125" r="25" fill="white" />
      </svg>
      
      <svg className="floral-decoration bottom-right" width="200" height="200" viewBox="0 0 200 200" style={{ position: 'absolute', bottom: 20, right: 20, opacity: 0.1 }}>
        <circle cx="100" cy="100" r="20" fill="white" />
        <circle cx="100" cy="60" r="30" fill="white" />
        <circle cx="140" cy="100" r="30" fill="white" />
        <circle cx="100" cy="140" r="30" fill="white" />
        <circle cx="60" cy="100" r="30" fill="white" />
        <circle cx="75" cy="75" r="25" fill="white" />
        <circle cx="125" cy="75" r="25" fill="white" />
        <circle cx="125" cy="125" r="25" fill="white" />
        <circle cx="75" cy="125" r="25" fill="white" />
      </svg>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '60px 20px 20px', position: 'relative', zIndex: 1 }}>
        {/* Main Footer Content */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 40, marginBottom: 50 }}>
          {/* Brand Section */}
          <div>
            <h3 className="font-display" style={{ fontSize: 24, fontWeight: 600, marginBottom: 16, letterSpacing: '0.1em' }}>SEERIAL</h3>
            <p className="font-body" style={{ fontSize: 14, lineHeight: 1.8, marginBottom: 20, color: 'rgba(255, 255, 255, 0.9)' }}>
              Premium girls wear, wholesale only. Est. 2016 · Mumbai, India.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <a href="https://instagram.com/@seerial_apparel" target="_blank" rel="noopener noreferrer" style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255, 255, 255, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#fff'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}>
                <Instagram size={18} />
              </a>
              <a href="mailto:twinsapparel0308@gmail.com" style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255, 255, 255, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#fff'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}>
                <Mail size={18} />
              </a>
              <a href="tel:+919987504050" style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255, 255, 255, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#fff'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}>
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Shop Section */}
          <div>
            <h4 className="font-body" style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Shop</h4>
            <ul className="font-body" style={{ listStyle: 'none', fontSize: 14, lineHeight: 2, color: 'rgba(255, 255, 255, 0.9)' }}>
              <li><Link href="/collections/dresses" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffe4f0'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)'}>Dresses</Link></li>
              <li><Link href="/collections/tops" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffe4f0'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)'}>Tops & Shirts</Link></li>
              <li><Link href="/collections/bottoms" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffe4f0'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)'}>Bottoms & Skirts</Link></li>
              <li><Link href="/collections/festive-sets" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffe4f0'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)'}>Festive Sets</Link></li>
              <li><Link href="/collections/co-ord-sets" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffe4f0'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)'}>Co-ord Sets</Link></li>
            </ul>
          </div>

          {/* Company Section */}
          <div>
            <h4 className="font-body" style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Company</h4>
            <ul className="font-body" style={{ listStyle: 'none', fontSize: 14, lineHeight: 2, color: 'rgba(255, 255, 255, 0.9)' }}>
              <li><Link href="/our-journey" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffe4f0'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)'}>Our Journey</Link></li>
              <li><Link href="/policies" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffe4f0'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)'}>Info & Policies</Link></li>
              <li><Link href="/become-partner" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffe4f0'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)'}>Become a Partner</Link></li>
            </ul>
          </div>

          {/* Get In Touch Section */}
          <div>
            <h4 className="font-body" style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Get In Touch</h4>
            <ul className="font-body" style={{ listStyle: 'none', fontSize: 14, lineHeight: 2, color: 'rgba(255, 255, 255, 0.9)' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={14} />
                <a href="tel:+919987504050" style={{ color: 'inherit' }}>+91 9987504050</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={14} />
                <a href="mailto:twinsapparel0308@gmail.com" style={{ color: 'inherit' }}>twinsapparel0308@gmail.com</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Instagram size={14} />
                <a href="https://instagram.com/@seerial_apparel" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>@seerial_apparel</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.2)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <p className="font-body" style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.8)' }}>
            © {new Date().getFullYear()} Seerial Apparel. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 20, fontSize: 12 }}>
            <Link href="/privacy" style={{ color: 'rgba(255, 255, 255, 0.8)', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: 'rgba(255, 255, 255, 0.8)', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
