// Admin editable data storage
import { collection, doc, getDoc, setDoc, getDocs } from 'firebase/firestore';
import { db } from './firebase';

// Hero Carousel Management
export async function getHeroSlides() {
  try {
    const docRef = doc(db, 'settings', 'heroCarousel');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data().slides || [];
    }
    return [];
  } catch (error) {
    console.error('Error fetching hero slides:', error);
    return [];
  }
}

export async function updateHeroSlides(slides) {
  try {
    const docRef = doc(db, 'settings', 'heroCarousel');
    await setDoc(docRef, { slides, updatedAt: new Date() });
    return { success: true };
  } catch (error) {
    console.error('Error updating hero slides:', error);
    return { success: false, error: error.message };
  }
}

// Marquee Management
export async function getMarqueeText() {
  try {
    const docRef = doc(db, 'settings', 'marquee');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data().text || 'REGISTER FREE TO BROWSE PRICES · PREMIUM GIRLS WEAR · NEW ARRIVALS 2025 · SETS ONLY, NO SINGLE PIECES · MUMBAI, INDIA · 500+ RETAIL PARTNERS · 100+ CITIES';
    }
    return 'REGISTER FREE TO BROWSE PRICES · PREMIUM GIRLS WEAR · NEW ARRIVALS 2025 · SETS ONLY, NO SINGLE PIECES · MUMBAI, INDIA · 500+ RETAIL PARTNERS · 100+ CITIES';
  } catch (error) {
    console.error('Error fetching marquee text:', error);
    return 'REGISTER FREE TO BROWSE PRICES · PREMIUM GIRLS WEAR · NEW ARRIVALS 2025';
  }
}

export async function updateMarqueeText(text) {
  try {
    const docRef = doc(db, 'settings', 'marquee');
    await setDoc(docRef, { text, updatedAt: new Date() });
    return { success: true };
  } catch (error) {
    console.error('Error updating marquee text:', error);
    return { success: false, error: error.message };
  }
}
