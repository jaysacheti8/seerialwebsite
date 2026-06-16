'use client';
/* eslint-disable react-hooks/set-state-in-effect */

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'seerial_cart';

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch (e) { /* ignore */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (e) { /* ignore */ }
    }
  }, [items, ready]);

  const addItem = useCallback((item) => {
    setItems((prev) => {
      const idx = prev.findIndex((p) => p.productId === item.productId);
      if (idx >= 0) {
        const next = [...prev];
        const sets = next[idx].sets + item.sets;
        next[idx] = { ...next[idx], sets, lineTotal: sets * next[idx].pricePerSet };
        return next;
      }
      return [...prev, { ...item, lineTotal: item.sets * item.pricePerSet }];
    });
  }, []);

  const updateSets = useCallback((productId, sets) => {
    setItems((prev) => prev.map((p) => (p.productId === productId ? { ...p, sets: Math.max(1, sets), lineTotal: Math.max(1, sets) * p.pricePerSet } : p)));
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((p) => p.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((s, i) => s + i.sets, 0);
  const grandTotal = items.reduce((s, i) => s + i.lineTotal, 0);

  return (
    <CartContext.Provider value={{ items, addItem, updateSets, removeItem, clear, count, grandTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
