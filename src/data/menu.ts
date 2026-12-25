export type MenuCategoryId =
  | 'all'
  | 'appetizer'
  | 'bbq'
  | 'cultural-dishes'
  | 'desi-dishes'
  | 'karahi'
  | 'lahori-khabay'
  | 'naan-menu'
  | 'roti-and-paratha'
  | 'rice-and-biryani'
  | 'fast-food-menu'
  | 'drinks-and-desserts';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  image: string;
}

export interface MenuItem {
  id: string;
  name: string;
  categories: Exclude<MenuCategoryId, 'all'>[];
  primaryCategory: Exclude<MenuCategoryId, 'all'>;
  price: number;
  description?: string;
  inStock?: boolean;
  image?: string;
}

export interface CartMap {
  [id: string]: {
    item: MenuItem;
    quantity: number;
  };
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: 'All Menu', shortLabel: 'All (63)', image: '/images/hero-banquet.webp' },
  { id: 'appetizer', label: 'Appetizer', shortLabel: 'Appetizer', image: '/images/appetizers-chaat.webp' },
  { id: 'bbq', label: 'BBQ', shortLabel: 'BBQ', image: '/images/bbq-platter.webp' },
  { id: 'cultural-dishes', label: 'Cultural Dishes', shortLabel: 'Cultural Dishes', image: '/images/beef-nihari.webp' },
  { id: 'desi-dishes', label: 'Desi Dishes', shortLabel: 'Desi Dishes', image: '/images/weekend-buffet.webp' },
  { id: 'karahi', label: 'Karahi', shortLabel: 'Karahi', image: '/images/karahi.webp' },
  { id: 'lahori-khabay', label: 'Lahori Khabay', shortLabel: 'Lahori Khabay', image: '/images/beef-nihari.webp' },
  { id: 'naan-menu', label: 'Naan Menu', shortLabel: 'Naan Menu', image: '/images/weekend-buffet.webp' },
  { id: 'roti-and-paratha', label: 'Roti and Paratha', shortLabel: 'Roti and Paratha', image: '/images/weekend-buffet.webp' },
  { id: 'rice-and-biryani', label: 'Rice & Biryani', shortLabel: 'Rice & Biryani', image: '/images/hero-banquet.webp' },
  { id: 'fast-food-menu', label: 'Fast Food Menu', shortLabel: 'Fast Food Menu', image: '/images/over-rice-crispy.webp' },
  { id: 'drinks-and-desserts', label: 'Drinks and Desserts', shortLabel: 'Drinks and Desserts', image: '/images/chai-desserts.webp' },
];

export const SIGNATURE_DISHES: {
  menuId: string;
  eyebrow: string;
  image: string;
  featured?: boolean;
}[] = [
  {
    menuId: 'beef-nihari',
    eyebrow: 'Lahori Khabay',
    image: '/images/beef-nihari.webp',
    featured: true,
  },
  {
    menuId: 'goat-mutton-karahi',
    eyebrow: 'Karahi',
    image: '/images/karahi.webp',
  },
  {
    menuId: 'malai-boti',
    eyebrow: 'BBQ',
    image: '/images/bbq-platter.webp',
  },
  {
    menuId: 'gol-guppy-plate',
    eyebrow: 'Appetizer',
    image: '/images/appetizers-chaat.webp',
  },
  {
    menuId: 'chicken-over-rice',
    eyebrow: 'Fast Food Menu',
    image: '/images/over-rice-crispy.webp',
  },
  {
    menuId: 'special-lahori-chai',
    eyebrow: 'Drinks and Desserts',
    image: '/images/chai-desserts.webp',
  },
];

// Exact 63 live items from lahoridesihalalfood.com — names, categories, prices, and descriptions kept unchanged.
export const MENU_ITEMS: MenuItem[] = [
  // Appetizer (7)
  {
    id: 'fish-pakora',
    name: 'Fish Pakora (6pcs)',
    categories: ['appetizer'],
    primaryCategory: 'appetizer',
    price: 7.99,
    image: '/images/appetizers-chaat.webp',
  },
  {
    id: 'gol-guppy-plate',
    name: 'Gol Guppy Plate',
    categories: ['appetizer'],
    primaryCategory: 'appetizer',
    price: 8.99,
    image: '/images/appetizers-chaat.webp',
  },
  {
    id: 'papri-chaat',
    name: 'Papri Chaat',
    categories: ['appetizer'],
    primaryCategory: 'appetizer',
    price: 8.99,
    image: '/images/appetizers-chaat.webp',
  },
  {
    id: 'samosa-chaat',
    name: 'Samosa Chaat',
    categories: ['appetizer'],
    primaryCategory: 'appetizer',
    price: 7.99,
    image: '/images/appetizers-chaat.webp',
  },
  {
    id: 'shami-kabab',
    name: 'Shami Kabab (2pcs)',
    categories: ['appetizer'],
    primaryCategory: 'appetizer',
    price: 9.99,
  },
  {
    id: 'vegetable-pakora',
    name: 'Vegetable Pakora (6pcs)',
    categories: ['appetizer'],
    primaryCategory: 'appetizer',
    price: 6.99,
  },
  {
    id: 'vegetable-samosa',
    name: 'Vegetable Samosa (2pcs)',
    categories: ['appetizer'],
    primaryCategory: 'appetizer',
    price: 4.99,
    image: '/images/appetizers-chaat.webp',
  },

  // BBQ (6)
  {
    id: 'beef-kabab',
    name: 'Beef Kabab [2Pcs]',
    categories: ['bbq'],
    primaryCategory: 'bbq',
    price: 7.99,
    image: '/images/bbq-platter.webp',
  },
  {
    id: 'chicken-boti',
    name: 'Chicken Boti [6Pcs]',
    categories: ['bbq'],
    primaryCategory: 'bbq',
    price: 10.99,
    image: '/images/bbq-platter.webp',
  },
  {
    id: 'chicken-kabab',
    name: 'Chicken Kabab [2Pcs]',
    categories: ['bbq'],
    primaryCategory: 'bbq',
    price: 6.99,
    image: '/images/bbq-platter.webp',
  },
  {
    id: 'chicken-tandoori-chest',
    name: 'Chicken Tandoori Chest Piece',
    categories: ['bbq'],
    primaryCategory: 'bbq',
    price: 9.99,
    image: '/images/bbq-platter.webp',
  },
  {
    id: 'chicken-tandoori-leg',
    name: 'Chicken Tandoori Leg Piece',
    categories: ['bbq'],
    primaryCategory: 'bbq',
    price: 9.99,
    image: '/images/bbq-platter.webp',
  },
  {
    id: 'malai-boti',
    name: 'Malai Boti [6Pcs]',
    categories: ['bbq'],
    primaryCategory: 'bbq',
    price: 11.99,
    image: '/images/bbq-platter.webp',
  },

  // Cultural Dishes (10)
  {
    id: 'aalu-palak',
    name: 'Aalu Palak',
    categories: ['cultural-dishes'],
    primaryCategory: 'cultural-dishes',
    price: 12.99,
  },
  {
    id: 'chicken-kabab-masala',
    name: 'CHICKEN KABAB MASALA',
    categories: ['cultural-dishes'],
    primaryCategory: 'cultural-dishes',
    price: 14.99,
  },
  {
    id: 'chicken-palak',
    name: 'Chicken Palak',
    categories: ['cultural-dishes'],
    primaryCategory: 'cultural-dishes',
    price: 14.99,
    image: '/images/palak-chicken.webp',
  },
  {
    id: 'chicken-tikka-masala',
    name: 'CHICKEN TIKKA MASALA',
    categories: ['cultural-dishes'],
    primaryCategory: 'cultural-dishes',
    price: 16.99,
  },
  {
    id: 'daal-chana',
    name: 'Daal Chana',
    categories: ['cultural-dishes'],
    primaryCategory: 'cultural-dishes',
    price: 11.99,
  },
  {
    id: 'daal-mash',
    name: 'Daal Mash',
    categories: ['cultural-dishes'],
    primaryCategory: 'cultural-dishes',
    price: 11.99,
    inStock: false,
  },
  {
    id: 'lahori-chanay',
    name: 'Lahori Chanay',
    categories: ['cultural-dishes'],
    primaryCategory: 'cultural-dishes',
    price: 13.99,
    image: '/images/lahori-chanay.webp',
  },
  {
    id: 'lahori-murgh-channay',
    name: 'Lahori Murgh Channay',
    categories: ['cultural-dishes'],
    primaryCategory: 'cultural-dishes',
    price: 15.99,
  },
  {
    id: 'mutton-palak',
    name: 'Mutton Palak',
    categories: ['cultural-dishes'],
    primaryCategory: 'cultural-dishes',
    price: 17.99,
  },
  {
    id: 'special-kari-pakora',
    name: 'SPECIAL KARI PAKORA',
    categories: ['cultural-dishes'],
    primaryCategory: 'cultural-dishes',
    price: 14.99,
  },

  // Desi Dishes (4 unique + Special Lahori Chai cross-listed below)
  {
    id: 'butter-chicken',
    name: 'Butter Chicken – 1 lb',
    categories: ['desi-dishes'],
    primaryCategory: 'desi-dishes',
    price: 14.99,
  },
  {
    id: 'chicken-haleem',
    name: 'Chicken Haleem – 1 lb',
    categories: ['desi-dishes'],
    primaryCategory: 'desi-dishes',
    price: 14.99,
  },
  {
    id: 'chicken-qorma',
    name: 'Chicken Qorma – 1 lb',
    categories: ['desi-dishes'],
    primaryCategory: 'desi-dishes',
    price: 15.99,
    image: '/images/chicken-qorma.webp',
  },
  {
    id: 'mutton-qorma',
    name: 'Mutton Qorma – 1 lb',
    categories: ['desi-dishes'],
    primaryCategory: 'desi-dishes',
    price: 17.99,
    image: '/images/beef-qorma.webp',
  },

  // Karahi (3)
  {
    id: 'beef-karahi',
    name: 'Beef Karahi – 1 lb',
    categories: ['karahi'],
    primaryCategory: 'karahi',
    price: 17.99,
    image: '/images/karahi.webp',
  },
  {
    id: 'chicken-karahi',
    name: 'Chicken Karahi – 1 lb',
    categories: ['karahi'],
    primaryCategory: 'karahi',
    price: 15.99,
    image: '/images/karahi.webp',
  },
  {
    id: 'goat-mutton-karahi',
    name: 'Goat (Mutton) Karahi – 1 lb',
    categories: ['karahi'],
    primaryCategory: 'karahi',
    price: 19.99,
    image: '/images/karahi.webp',
  },

  // Lahori Khabay (3)
  {
    id: 'beef-nihari',
    name: 'Beef Nihari',
    categories: ['lahori-khabay'],
    primaryCategory: 'lahori-khabay',
    price: 21.99,
    description: 'Beef Stew made with special spices.',
    image: '/images/beef-nihari.webp',
  },
  {
    id: 'beef-paye',
    name: 'Beef Paye',
    categories: ['lahori-khabay'],
    primaryCategory: 'lahori-khabay',
    price: 16.99,
    image: '/images/lahori-paye.webp',
  },
  {
    id: 'goat-paye',
    name: 'Goat Paye',
    categories: ['lahori-khabay'],
    primaryCategory: 'lahori-khabay',
    price: 19.99,
    image: '/images/lahori-paye.webp',
  },

  // Naan Menu (7)
  {
    id: 'aalu-wala-naan',
    name: 'Aalu Wala Naan',
    categories: ['naan-menu'],
    primaryCategory: 'naan-menu',
    price: 7.99,
  },
  {
    id: 'beef-qeema-naan',
    name: 'Beef Qeema Naan',
    categories: ['naan-menu'],
    primaryCategory: 'naan-menu',
    price: 9.99,
  },
  {
    id: 'butter-naan',
    name: 'Butter Naan',
    categories: ['naan-menu'],
    primaryCategory: 'naan-menu',
    price: 2.49,
  },
  {
    id: 'chicken-qeema-naan',
    name: 'Chicken Qeema Naan',
    categories: ['naan-menu'],
    primaryCategory: 'naan-menu',
    price: 9.99,
  },
  {
    id: 'garlic-naan',
    name: 'Garlic Naan',
    categories: ['naan-menu'],
    primaryCategory: 'naan-menu',
    price: 3.49,
  },
  {
    id: 'plain-naan',
    name: 'Plain Naan',
    categories: ['naan-menu'],
    primaryCategory: 'naan-menu',
    price: 2.49,
  },
  {
    id: 'sesame-naan',
    name: 'Sesame Naan',
    categories: ['naan-menu'],
    primaryCategory: 'naan-menu',
    price: 2.99,
  },

  // Roti and Paratha (2)
  {
    id: 'plain-roti',
    name: 'Plain Roti',
    categories: ['roti-and-paratha'],
    primaryCategory: 'roti-and-paratha',
    price: 2.99,
  },
  {
    id: 'tandoori-paratha-lachewala',
    name: 'Tandoori Paratha Lachewala',
    categories: ['roti-and-paratha'],
    primaryCategory: 'roti-and-paratha',
    price: 3.99,
  },

  // Rice & Biryani (6 — Chicken Over Rice & Lamb Over Rice also in Fast Food Menu)
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    categories: ['rice-and-biryani'],
    primaryCategory: 'rice-and-biryani',
    price: 14.99,
    description: 'Chicken prepared with Special Spices then steamed in Rice.',
    image: '/images/chicken-biryani.webp',
  },
  {
    id: 'chicken-over-rice',
    name: 'Chicken Over Rice',
    categories: ['rice-and-biryani', 'fast-food-menu'],
    primaryCategory: 'rice-and-biryani',
    price: 9.99,
    image: '/images/over-rice-crispy.webp',
  },
  {
    id: 'goat-mutton-biryani',
    name: 'Goat (Mutton) Biryani',
    categories: ['rice-and-biryani'],
    primaryCategory: 'rice-and-biryani',
    price: 17.99,
    image: '/images/hero-banquet.webp',
  },
  {
    id: 'lamb-over-rice',
    name: 'Lamb Over Rice',
    categories: ['rice-and-biryani', 'fast-food-menu'],
    primaryCategory: 'rice-and-biryani',
    price: 9.99,
    image: '/images/over-rice-crispy.webp',
  },
  {
    id: 'plain-rice',
    name: 'Plain Rice',
    categories: ['rice-and-biryani'],
    primaryCategory: 'rice-and-biryani',
    price: 4.49,
  },
  {
    id: 'vegetable-biryani',
    name: 'Vegetable Biryani',
    categories: ['rice-and-biryani'],
    primaryCategory: 'rice-and-biryani',
    price: 11.99,
  },

  // Fast Food Menu (3 unique + Chicken Over Rice, Lamb Over Rice, Pepsi, Sprite, Water cross-listed)
  {
    id: 'chicken-hot-wings',
    name: 'Chicken hot Wings',
    categories: ['fast-food-menu'],
    primaryCategory: 'fast-food-menu',
    price: 8.99,
    image: '/images/over-rice-crispy.webp',
  },
  {
    id: 'chicken-sandwich',
    name: 'Chicken Sandwich',
    categories: ['fast-food-menu'],
    primaryCategory: 'fast-food-menu',
    price: 9.49,
    image: '/images/over-rice-crispy.webp',
  },
  {
    id: 'fries-and-drink-addon',
    name: 'Fries and Drink (Add-on) with Sandwich',
    categories: ['fast-food-menu'],
    primaryCategory: 'fast-food-menu',
    price: 7.99,
  },

  // Drinks and Desserts (12 — Special Lahori Chai also in Desi Dishes; Pepsi/Sprite/Water also in Fast Food Menu)
  {
    id: 'falooda',
    name: 'Falooda',
    categories: ['drinks-and-desserts'],
    primaryCategory: 'drinks-and-desserts',
    price: 9.99,
  },
  {
    id: 'gulab-jaman',
    name: 'Gulab Jaman – 2 pcs',
    categories: ['drinks-and-desserts'],
    primaryCategory: 'drinks-and-desserts',
    price: 4.99,
    image: '/images/chai-desserts.webp',
  },
  {
    id: 'kheer',
    name: 'Kheer',
    categories: ['drinks-and-desserts'],
    primaryCategory: 'drinks-and-desserts',
    price: 4.99,
  },
  {
    id: 'kulfi',
    name: 'Kulfi',
    categories: ['drinks-and-desserts'],
    primaryCategory: 'drinks-and-desserts',
    price: 3.99,
  },
  {
    id: 'lassi-mango',
    name: 'Lassi – Mango',
    categories: ['drinks-and-desserts'],
    primaryCategory: 'drinks-and-desserts',
    price: 4.99,
    image: '/images/chai-desserts.webp',
  },
  {
    id: 'lassi-salty',
    name: 'Lassi – Salty',
    categories: ['drinks-and-desserts'],
    primaryCategory: 'drinks-and-desserts',
    price: 4.99,
  },
  {
    id: 'lassi-sweet',
    name: 'Lassi – Sweet',
    categories: ['drinks-and-desserts'],
    primaryCategory: 'drinks-and-desserts',
    price: 3.99,
  },
  {
    id: 'pepsi',
    name: 'Pepsi',
    categories: ['drinks-and-desserts', 'fast-food-menu'],
    primaryCategory: 'drinks-and-desserts',
    price: 0.99,
  },
  {
    id: 'ras-malai',
    name: 'Ras Malai – 2pcs',
    categories: ['drinks-and-desserts'],
    primaryCategory: 'drinks-and-desserts',
    price: 5.99,
    image: '/images/chai-desserts.webp',
  },
  {
    id: 'special-lahori-chai',
    name: 'Special Lahori Chai',
    categories: ['drinks-and-desserts', 'desi-dishes'],
    primaryCategory: 'drinks-and-desserts',
    price: 4.99,
    image: '/images/chai-desserts.webp',
  },
  {
    id: 'sprite',
    name: 'Sprite',
    categories: ['drinks-and-desserts', 'fast-food-menu'],
    primaryCategory: 'drinks-and-desserts',
    price: 0.99,
  },
  {
    id: 'water',
    name: 'Water',
    categories: ['drinks-and-desserts', 'fast-food-menu'],
    primaryCategory: 'drinks-and-desserts',
    price: 0.99,
  },
];

export function getCategoryItems(categoryId: MenuCategoryId): MenuItem[] {
  if (categoryId === 'all') return MENU_ITEMS;
  return MENU_ITEMS.filter((item) => item.categories.includes(categoryId));
}
