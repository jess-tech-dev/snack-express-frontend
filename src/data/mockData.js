export const CATEGORIES = [
  { id: 'all', name: 'Tout' },
  { id: 'sales', name: 'Salés' },
  { id: 'sucres', name: 'Sucrés' },
  { id: 'boissons', name: 'Boissons' },
  { id: 'combos', name: 'Combos Express' },
];

export const PRODUCTS = [
  {
    id: 1,
    category: 'sales',
    name: 'Samoussas Viande Épicée (x5)',
    description: 'Croustillants, farcis au bœuf haché assaisonné et herbes fraîches.',
    price_cdf: 7500,
    tag: 'Populaire',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=75',
  },
  {
    id: 2,
    category: 'sales',
    name: 'Mini-Burgers Poulet Grillé (x2)',
    description: 'Pain brioché moelleux, filet de poulet mariné, sauce maison.',
    price_cdf: 12000,
    tag: 'Best-seller',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=75',
  },
  {
    id: 3,
    category: 'sucres',
    name: 'Beignets Soufflés Vanille & Miel',
    description: 'Portion de 8 beignets dorés servis tièdes avec filet de miel.',
    price_cdf: 5000,
    tag: null,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=75',
  },
  {
    id: 4,
    category: 'sucres',
    name: 'Crêpes Nutella & Banane',
    description: 'Deux grandes crêpes fines garnies de pâte à tartiner et bananes.',
    price_cdf: 8500,
    tag: null,
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=75',
  },
  {
    id: 5,
    category: 'boissons',
    name: 'Jus de Gingembre & Ananas Frais (50cl)',
    description: 'Pressé à froid, tonifiant et légèrement sucré.',
    price_cdf: 4500,
    tag: 'Frais',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=75',
  },
  {
    id: 6,
    category: 'combos',
    name: 'Box Pause Bureau',
    description: '3 Samoussas + 1 Mini-Burger + 1 Jus naturel 50cl.',
    price_cdf: 15000,
    tag: 'Économique',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=75',
  },
];

export const DELIVERY_ZONES = [
  { id: 'gombe', name: 'Gombe', fee_cdf: 4000, time: '25-35 min' },
  { id: 'ngaliema', name: 'Ngaliema', fee_cdf: 5000, time: '35-45 min' },
  { id: 'limete', name: 'Limete', fee_cdf: 5000, time: '35-45 min' },
  { id: 'kintambo', name: 'Kintambo / Bandal', fee_cdf: 4500, time: '30-40 min' },
  { id: 'mont-ngafula', name: 'Mont-Ngafula', fee_cdf: 6000, time: '45-60 min' },
];
