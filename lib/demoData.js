// Demo seed data with REAL apparel images so the storefront looks complete
// before/while admins upload their own photos to Firebase Storage.

export const HERO_SLIDES = [
  {
    title: 'Introducing \u2014 Fairy Dreams',
    cta: 'Shop New Arrivals',
    href: '/collections/dresses',
    image: 'https://images.unsplash.com/photo-1578897367107-2828e351c8a8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxnaXJscyUyMGRyZXNzfGVufDB8fHx8MTc4MDc3OTkxMnww&ixlib=rb-4.1.0&q=85',
  },
  {
    title: 'Festive Edit \u2014 Pink & Gold',
    cta: 'Explore Festive Sets',
    href: '/collections/festive-sets',
    image: 'https://images.pexels.com/photos/19127065/pexels-photo-19127065.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1600',
  },
  {
    title: 'Everyday Charm \u2014 Co-ord Sets',
    cta: 'Browse Collections',
    href: '/collections/co-ord-sets',
    image: 'https://images.pexels.com/photos/28761320/pexels-photo-28761320.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1600',
  },
];

export const DEMO_CATEGORIES = [
  { id: 'dresses', name: 'Party & Festive Dresses', slug: 'dresses', productCount: 24, order: 1, coverImageUrl: 'https://images.pexels.com/photos/36046015/pexels-photo-36046015.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900' },
  { id: 'tops', name: 'Casual Tops', slug: 'tops', productCount: 18, order: 2, coverImageUrl: 'https://images.pexels.com/photos/7988714/pexels-photo-7988714.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=650' },
  { id: 'bottoms', name: 'Bottoms & Skirts', slug: 'bottoms', productCount: 15, order: 3, coverImageUrl: 'https://images.pexels.com/photos/5264112/pexels-photo-5264112.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=650' },
  { id: 'festive-sets', name: 'Complete Sets', slug: 'festive-sets', productCount: 21, order: 4, coverImageUrl: 'https://images.pexels.com/photos/36045982/pexels-photo-36045982.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=650' },
  { id: 'co-ord-sets', name: 'Co-ord Sets', slug: 'co-ord-sets', productCount: 12, order: 5, coverImageUrl: 'https://images.pexels.com/photos/29138550/pexels-photo-29138550.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=650' },
];

const P = [
  'https://images.pexels.com/photos/10971806/pexels-photo-10971806.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700',
  'https://images.unsplash.com/photo-1618232468971-54188a224417?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwyfHxnaXJscyUyMGRyZXNzfGVufDB8fHx8MTc4MDc3OTkxMnww&ixlib=rb-4.1.0&q=85',
  'https://images.unsplash.com/photo-1650602979536-74222284e5e2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHw0fHxnaXJsJTIwZnJvY2t8ZW58MHx8fHwxNzgwNzc5OTIwfDA&ixlib=rb-4.1.0&q=85',
  'https://images.pexels.com/photos/32667438/pexels-photo-32667438.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700',
  'https://images.pexels.com/photos/9947132/pexels-photo-9947132.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700',
  'https://images.pexels.com/photos/29138542/pexels-photo-29138542.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700',
  'https://images.pexels.com/photos/17918920/pexels-photo-17918920.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700',
  'https://images.pexels.com/photos/36046015/pexels-photo-36046015.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700',
];

const names = ['Rosette Tulle Gown', 'Blossom Frock', 'Fairy Tale Dress', 'Petal Party Set', 'Sunshine Co-ord', 'Lace Charm Top', 'Pleated Sky Skirt', 'Golden Hour Set'];
const cats = ['dresses', 'dresses', 'dresses', 'festive-sets', 'co-ord-sets', 'tops', 'bottoms', 'festive-sets'];
const ages = ['2-4', '4-6', '6-8', '0-2', '8-10', '4-6', '6-8', '2-4'];
const tags = ['NEW', 'BESTSELLER', 'NEW', 'BESTSELLER', 'NEW', '', 'NEW', 'BESTSELLER'];

export const DEMO_PRODUCTS = names.map((name, i) => ({
  id: `demo-${i + 1}`,
  name,
  category: cats[i],
  categorySlug: cats[i],
  ageGroup: ages[i],
  description: 'A premium piece from our latest collection, crafted with soft breathable fabric and delicate detailing. Sold in complete assorted sets only.',
  pricePerPiece: [999, 849, 1199, 749, 899, 599, 699, 1099][i],
  piecesPerSet: [4, 4, 5, 6, 5, 6, 5, 4][i],
  pricePerSet: [3996, 3396, 5995, 4494, 4495, 3594, 3495, 4396][i],
  images: [P[i], P[(i + 1) % P.length], P[(i + 2) % P.length]],
  material: '100% Cotton blend. Machine wash cold, do not bleach, line dry in shade.',
  moq: 'Minimum order: 1 set. Sold in complete assorted-size sets only.',
  isFeatured: i < 6,
  tag: tags[i],
  createdAt: Date.now() - i * 86400000,
}));

export const JOURNEY_STATS = { productsSold: '+5 Cr', retailersTiedUp: '500+', citiesReached: '120+' };

export const JOURNEY_MILESTONES = [
  { id: 'm1', year: '2016', title: 'The Beginning', description: 'Seerial Apparel founded in Mumbai with a dream of premium girls wear.', order: 1 },
  { id: 'm2', year: '2018', title: 'Going National', description: 'Expanded to 50+ cities across India with our festive collections.', order: 2 },
  { id: 'm3', year: '2021', title: '500 Partners', description: 'Crossed 500 loyal retail partners nationwide.', order: 3 },
  { id: 'm4', year: '2024', title: 'New Horizons', description: 'Launched our wholesale portal serving 120+ cities.', order: 4 },
];

export const INFO_DEFAULTS = {
  companyPolicy: { content: 'Seerial Apparel is a B2B wholesale brand. Products are sold in complete assorted sets only \u2014 no single pieces. Registration is free and required to view wholesale prices and place inquiries.' },
  returnRefundPolicy: { content: 'Returns are accepted only for manufacturing defects reported within 48 hours of delivery. Sets must be unused with original packaging. Refunds processed within 7 business days.' },
  shopLocation: { addressText: 'Seerial Apparel Warehouse, Mumbai, Maharashtra, India', mapEmbedUrl: '', workingHours: 'Mon\u2013Sat, 10:00 AM \u2013 7:00 PM' },
  termsAndConditions: { content: 'All orders are subject to availability. Prices are exclusive of GST unless stated. Dispatch within 3\u20135 business days. By placing an inquiry you agree to our wholesale terms.' },
  contactUs: { phone: '+91 9987504050', whatsapp: 'https://wa.me/919987504050', email: 'twinsapparel0308@gmail.com' },
};
