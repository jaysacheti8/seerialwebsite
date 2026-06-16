import { storage } from '@/lib/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export async function uploadFiles(files, prefix) {
  const urls = [];
  for (const file of Array.from(files)) {
    const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const r = ref(storage, `${prefix}/${Date.now()}_${safe}`);
    await uploadBytes(r, file);
    urls.push(await getDownloadURL(r));
  }
  return urls;
}

export const CATEGORY_OPTIONS = [
  { label: 'Dresses', slug: 'dresses' },
  { label: 'Tops', slug: 'tops' },
  { label: 'Bottoms', slug: 'bottoms' },
  { label: 'Festive Sets', slug: 'festive-sets' },
  { label: 'Co-ord Sets', slug: 'co-ord-sets' },
];

export const AGE_OPTIONS = ['0-2', '2-4', '4-6', '6-8', '8-10', '10-12', '12-14'];
