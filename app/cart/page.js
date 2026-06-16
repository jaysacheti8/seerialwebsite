'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import SubmitButton from '@/components/SubmitButton';
import { useCart } from '@/lib/CartContext';
import { useAuth } from '@/lib/AuthContext';
import { formatINR, buildWhatsAppUrl } from '@/lib/format';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Minus, Plus, X } from 'lucide-react';

export default function CartPage() {
  const { items, updateSets, removeItem, grandTotal, clear } = useCart();
  const { profile, isRetailer, isLoggedIn } = useAuth();
  const router = useRouter();

  const buildMessage = () => {
    let msg = `Hello Seerial Apparel,\nI'd like to place a wholesale inquiry:\n\n`;
    msg += `🏪 Business: ${profile?.businessName || '[Business Name]'}\n`;
    msg += `📍 City: ${profile?.city || '[City]'}\n`;
    msg += `🪪 GSTIN: ${profile?.gstin || '[GSTIN]'}\n\n`;
    msg += `🛒 Order Details:\n`;
    items.forEach((it, i) => {
      msg += `${i + 1}. ${it.productName} (ID: ${it.productId})\n   ${it.sets} Set${it.sets > 1 ? 's' : ''} × ${formatINR(it.pricePerSet)}/set = ${formatINR(it.lineTotal)}\n\n`;
    });
    const totalSets = items.reduce((sum, it) => sum + it.sets, 0);
    msg += `📦 Total Sets Ordered: ${totalSets}\n`;
    msg += `💰 Grand Total: ${formatINR(grandTotal)}`;
    return msg;
  };

  const sendInquiry = async () => {
    if (!items.length) throw new Error('empty');
    if (!isLoggedIn) {
      router.push('/register?redirect=/cart');
      return;
    }
    const message = buildMessage();
    try {
      await addDoc(collection(db, 'inquiries'), {
        retailerUid: profile?.uid || null,
        businessName: profile?.businessName || '',
        city: profile?.city || '',
        gstin: profile?.gstin || '',
        items,
        grandTotal,
        whatsappMessageText: message,
        sentAt: serverTimestamp(),
      });
    } catch (e) {
      // Even if Firestore save fails, still let them message on WhatsApp.
      console.error('inquiry save failed', e);
    }
    window.open(buildWhatsAppUrl(message), '_blank');
    clear();
  };

  return (
    <SiteShell>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 20px 64px' }}>
        <h1 className="font-display" style={{ fontSize: 36, fontWeight: 300, color: '#1a1a1a', marginBottom: 24 }}>Inquiry Cart</h1>
        {!items.length ? (
          <div className="font-body" style={{ padding: 60, textAlign: 'center', color: '#999' }}>
            Your inquiry cart is empty. <Link href="/collections/dresses" style={{ color: '#ff6eb4' }}>Browse collections →</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,60fr) minmax(0,40fr)', gap: 40 }} className="cart-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {items.map((it) => (
                <div key={it.productId} style={{ display: 'flex', gap: 16, alignItems: 'center', borderBottom: '1px solid #f0f0f0', paddingBottom: 16 }}>
                  <div style={{ flex: 1 }}>
                    <div className="font-body" style={{ fontSize: 13, color: '#1a1a1a' }}>{it.productName}</div>
                    <div className="font-body" style={{ fontSize: 11, color: '#999' }}>ID {it.productId}</div>
                    <div className="font-body" style={{ fontSize: 12, color: '#666', marginTop: 4 }}>{it.sets} × {formatINR(it.pricePerSet)}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button onClick={() => updateSets(it.productId, it.sets - 1)} style={qty}><Minus size={14} /></button>
                    <span className="font-body" style={{ width: 24, textAlign: 'center' }}>{it.sets}</span>
                    <button onClick={() => updateSets(it.productId, it.sets + 1)} style={qty}><Plus size={14} /></button>
                  </div>
                  <div className="font-display" style={{ fontSize: 16, color: '#c2185b', minWidth: 90, textAlign: 'right' }}>{formatINR(it.lineTotal)}</div>
                  <button onClick={() => removeItem(it.productId)} style={{ color: '#999' }}><X size={16} /></button>
                </div>
              ))}
            </div>
            <div style={{ background: '#faf9f7', padding: 28, borderRadius: 8, height: 'fit-content', position: 'sticky', top: 80 }}>
              <h2 className="font-display" style={{ fontSize: 24, color: '#1a1a1a' }}>Order Summary</h2>
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {items.map((it) => (
                  <div key={it.productId} style={{ display: 'flex', justifyContent: 'space-between' }} className="font-body">
                    <span style={{ fontSize: 12, color: '#666' }}>{it.productName} × {it.sets}</span>
                    <span style={{ fontSize: 12, color: '#1a1a1a' }}>{formatINR(it.lineTotal)}</span>
                  </div>
                ))}
              </div>
              <div style={{ height: 1, background: '#e8e8e8', margin: '16px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="font-body" style={{ fontSize: 12, color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Grand Total</span>
                <span className="font-display" style={{ fontSize: 32, color: '#c2185b' }}>{formatINR(grandTotal)}</span>
              </div>
              {profile && (
                <div className="font-body" style={{ marginTop: 16, fontSize: 11, color: '#999', lineHeight: 1.7 }}>
                  {profile.businessName}<br />{profile.city} {profile.gstin ? `· ${profile.gstin}` : ''}
                </div>
              )}
              <div style={{ marginTop: 18 }}>
                <SubmitButton onClick={sendInquiry} className="w-full" baseColor="#ff6eb4" hoverColor="#c2185b"><span style={{ display: 'inline-block', padding: '16px 0', width: '100%' }}>{isLoggedIn ? 'Send Inquiry on WhatsApp' : 'Register to Send Inquiry'}</span></SubmitButton>
              </div>
              {!isLoggedIn && <p className="font-body" style={{ fontSize: 11, color: '#ff6eb4', marginTop: 10 }}>Please register first to send inquiries.</p>}
            </div>
          </div>
        )}
      </div>
      <style>{`@media (max-width: 768px){ .cart-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </SiteShell>
  );
}

const qty = { width: 36, height: 36, border: '1px solid #e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', cursor: 'pointer' };
