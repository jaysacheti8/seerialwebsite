'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { auth, db, ADMIN_EMAIL } from '@/lib/firebase';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

const AuthContext = createContext(null);

// Never let a Firestore call hang the auth flow (Firestore may be unreachable).
function withTimeout(promise, ms, fallback) {
  return Promise.race([
    promise.catch(() => fallback),
    new Promise((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async (uid) => {
    const snap = await withTimeout(getDoc(doc(db, 'users', uid)), 4000, null);
    try {
      return snap && snap.exists && snap.exists() ? snap.data() : null;
    } catch (e) {
      return null;
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        let p = await loadProfile(u.uid);
        // Fallback: the known admin account is always admin even if Firestore is unreachable.
        if ((!p || !p.role) && u.email === ADMIN_EMAIL) {
          p = { uid: u.uid, email: u.email, businessName: 'Seerial Apparel', role: 'admin' };
        }
        setProfile(p);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, [loadProfile]);

  const login = useCallback(async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const p = await loadProfile(cred.user.uid);
    setProfile(p);
    return { user: cred.user, profile: p };
  }, [loadProfile]);

  const register = useCallback(async (data) => {
    const { email, password, ...rest } = data;
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const profileDoc = {
      uid: cred.user.uid,
      email,
      businessName: rest.businessName || '',
      ownerName: rest.ownerName || '',
      phone: rest.phone || '',
      gstin: rest.gstin || '',
      city: rest.city || '',
      address: rest.address || '',
      role: 'retailer',
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'users', cred.user.uid), profileDoc);
    setProfile(profileDoc);
    return cred.user;
  }, []);

  // Admin login: input may be a phone number; map to synthetic email.
  const adminLogin = useCallback(async (identifier, password) => {
    const email = identifier.includes('@') ? identifier : ADMIN_EMAIL;
    const adminProfile = (uid) => ({ uid, email, businessName: 'Seerial Apparel', role: 'admin' });
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      let p = await loadProfile(cred.user.uid);
      if (!p || p.role !== 'admin') {
        // Ensure admin doc exists, but don't let Firestore hang the login.
        withTimeout(setDoc(doc(db, 'users', cred.user.uid), {
          uid: cred.user.uid, email, businessName: 'Seerial Apparel', role: 'admin', createdAt: serverTimestamp(),
        }, { merge: true }), 4000, null);
        p = { ...adminProfile(cred.user.uid), ...(p || {}), role: 'admin' };
      }
      setProfile(p);
      return { user: cred.user, profile: p };
    } catch (err) {
      // Bootstrap admin account on first ever login attempt.
      if (email === ADMIN_EMAIL && (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential')) {
        try {
          const cred = await createUserWithEmailAndPassword(auth, email, password);
          const p = adminProfile(cred.user.uid);
          withTimeout(setDoc(doc(db, 'users', cred.user.uid), { ...p, createdAt: serverTimestamp() }), 4000, null);
          setProfile(p);
          return { user: cred.user, profile: p };
        } catch (createErr) {
          throw err; // account exists -> original error was wrong password
        }
      }
      throw err;
    }
  }, [loadProfile]);

  const logout = useCallback(async () => {
    await signOut(auth);
    setProfile(null);
  }, []);

  const value = {
    user,
    profile,
    loading,
    isRetailer: profile?.role === 'retailer',
    isAdmin: profile?.role === 'admin',
    isLoggedIn: !!user,
    login,
    register,
    adminLogin,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
