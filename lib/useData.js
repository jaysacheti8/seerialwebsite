'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { DEMO_CATEGORIES, DEMO_PRODUCTS, JOURNEY_MILESTONES, JOURNEY_STATS, INFO_DEFAULTS } from '@/lib/demoData';

// Resolve a firestore promise but never hang: fall back after `ms`.
function withTimeout(promise, ms, fallback) {
  return Promise.race([
    promise.catch(() => fallback),
    new Promise((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

async function readCollection(name, ms = 4000) {
  const snap = await withTimeout(getDocs(collection(db, name)), ms, null);
  if (!snap) return null;
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export function useCategories() {
  // Start with demo data so UI renders instantly; override if Firestore has data.
  const [data, setData] = useState(DEMO_CATEGORIES);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    (async () => {
      const items = await readCollection('categories');
      if (items && items.length) setData(items.sort((a, b) => (a.order || 0) - (b.order || 0)));
    })();
  }, []);
  return { data, loading };
}

export function useProducts(categorySlug) {
  const filterDemo = categorySlug ? DEMO_PRODUCTS.filter((p) => (p.categorySlug || p.category) === categorySlug) : DEMO_PRODUCTS;
  const [data, setData] = useState(filterDemo);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    (async () => {
      let items = await readCollection('products');
      if (items && items.length) {
        if (categorySlug) items = items.filter((p) => (p.categorySlug || p.category) === categorySlug);
        setData(items);
      }
    })();
  }, [categorySlug]);
  return { data, loading };
}

export function useProduct(id) {
  const [data, setData] = useState(() => DEMO_PRODUCTS.find((p) => p.id === id) || null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    (async () => {
      const snap = await withTimeout(getDoc(doc(db, 'products', id)), 4000, null);
      if (snap && snap.exists && snap.exists()) setData({ id: snap.id, ...snap.data() });
    })();
  }, [id]);
  return { data, loading };
}

export function useJourney() {
  const [milestones, setMilestones] = useState(JOURNEY_MILESTONES);
  const [stats, setStats] = useState(JOURNEY_STATS);
  useEffect(() => {
    (async () => {
      const items = await readCollection('journeyMilestones');
      if (items && items.length) setMilestones(items.sort((a, b) => (a.order || 0) - (b.order || 0)));
      const cfg = await withTimeout(getDoc(doc(db, 'journeyStats', 'config')), 4000, null);
      if (cfg && cfg.exists && cfg.exists()) setStats(cfg.data());
    })();
  }, []);
  return { milestones, stats };
}

export function useInfo() {
  const [info, setInfo] = useState(INFO_DEFAULTS);
  useEffect(() => {
    (async () => {
      const keys = ['companyPolicy', 'returnRefundPolicy', 'shopLocation', 'termsAndConditions', 'contactUs'];
      const next = { ...INFO_DEFAULTS };
      let changed = false;
      for (const k of keys) {
        const s = await withTimeout(getDoc(doc(db, 'infoPages', k)), 3000, null);
        if (s && s.exists && s.exists()) { next[k] = { ...next[k], ...s.data() }; changed = true; }
      }
      if (changed) setInfo(next);
    })();
  }, []);
  return info;
}
