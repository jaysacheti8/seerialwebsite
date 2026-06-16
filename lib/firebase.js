'use client';

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const isNew = !getApps().length;
const app = isNew ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);

// Force long-polling: streaming WebChannel is blocked by some proxies/ingress,
// which manifests as ERR_ABORTED on the Firestore Listen channel.
let _db;
try {
  _db = isNew
    ? initializeFirestore(app, { experimentalAutoDetectLongPolling: true, useFetchStreams: false })
    : getFirestore(app);
} catch (e) {
  _db = getFirestore(app);
}
export const db = _db;

export const storage = getStorage(app);
export default app;

// Admin login is done via phone number mapped to this synthetic email.
export const ADMIN_EMAIL = 'kevalsavla9945@gmail.com';
console.log(
  'API KEY:',
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY
);