export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  compareAtPrice?: number;
  sku?: string;
  stock?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'nutraglow' | 'nutrahealth' | 'nutracare' | 'combos';
  subtitle: string;
  description: string;
  benefits: string[];
  howToUse: string;
  ingredients: string;
  concerns: string[];
  helpsWith: string[];
  badge?: 'New' | 'Save 20%' | 'Save 25%' | 'Save 33%';
  imageUrl: string;
  lifestyleImageUrl?: string;
  gallery: string[];
  isCombo: boolean;
  comboItems?: string[];
  featured: boolean;
  variants: ProductVariant[];
  rating?: number;
  reviewCount?: number;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  productCountText?: string;
}

export interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  body: string;
  productName: string;
}

export interface HeroSlide {
  id: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
  mobileImageUrl?: string;
}

export interface UGCReel {
  id: string;
  instagramUrl: string;
  reelId: string;
  posterUrl?: string;
  videoUrl?: string;
  audioUrl?: string;
  productSlug?: string;
  handle?: string;
  caption?: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: 'all',
    name: 'Shop all',
    description: 'Every NutraStation blend, from face masks to superfood powders.',
  },
  {
    slug: 'nutraglow',
    name: 'NutraGlow',
    description: 'Natural face masks and ubtans for clear, glowing skin. Mix with rose water, milk or yogurt.',
    productCountText: '5 face masks · from Rs 299',
  },
  {
    slug: 'nutrahealth',
    name: 'NutraHealth',
    description: 'Organic powders, capsules and teas for everyday wellness.',
    productCountText: 'Powders, capsules, tea · from Rs 349',
  },
  {
    slug: 'nutracare',
    name: 'NutraCare',
    description: 'NutraCare is coming soon.',
  },
  {
    slug: 'combos',
    name: 'Combos',
    description: 'Curated combo packs at one price, with Cash on Delivery.',
    productCountText: '3 combos · save up to 33%',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-dust-glow',
    slug: 'dust-glow',
    name: 'Dust Glow (Ubtan)',
    category: 'nutraglow',
    subtitle: 'Ubtan scrub and face mask, 50 g',
    description:
      'Premium natural herbal face mask inspired by traditional ubtan rituals. Cleanses pores without overdrying, absorbs excess oil and dust, and restores a natural, healthy radiance.',
    benefits: [
      'Cleanses pores without overdrying',
      'Absorbs excess oil and daily dust',
      'Gentle natural exfoliation for a smooth texture',
      'Restores a balanced, golden bridal glow',
    ],
    howToUse:
      'Mix 1–2 tsp with rose water, milk or yogurt into a smooth paste. Apply to a cleansed face for 10–15 minutes. Rinse with lukewarm water. Use 1–2 times per week.',
    ingredients:
      'Chickpea flour (besan), sandalwood, turmeric, orange peel, rose petal, multani mitti.',
    concerns: ['tan', 'dull', 'oily'],
    helpsWith: ['Cleansing', 'Purifying', 'Exfoliation', 'Glow', 'Bridal'],
    imageUrl: '/products/dust.jpg',
    lifestyleImageUrl: '/products/dust-glow-lifestyle.webp',
    gallery: ['/products/dust.jpg', '/products/dust-glow-lifestyle.webp'],
    isCombo: false,
    featured: true,
    variants: [
      { id: 'var-dust-50', label: '50 g', price: 499, sku: 'NS-NG-DG50' },
    ],
    rating: 5,
    reviewCount: 14,
  },
  {
    id: 'prod-earth-glow',
    slug: 'earth-glow',
    name: 'Earth Glow (Multani Mitti)',
    category: 'nutraglow',
    subtitle: "Fuller's earth face mask powder",
    description:
      "100% natural Fuller's earth face mask powder. Renowned for clarifying skin, absorbing excess sebum, and tightening pores for a clean, matte finish.",
    benefits: [
      'Strong oil absorption for a clean, matte finish',
      'Deeply cleanses congested pores and reduces blackheads',
      'Cooling and soothing when mixed with floral waters',
      'Helpful as a targeted spot treatment for oily zones',
    ],
    howToUse:
      'Mix 1–2 tsp with rose water into a thick paste. Apply to face or oily areas. Let it partly dry, then rinse thoroughly. For sensitive skin, rinse before fully dry. Use weekly or as needed.',
    ingredients: "100% Multani Mitti (Fuller's earth).",
    concerns: ['oily', 'acne', 'pores'],
    helpsWith: ['Oil-absorption', 'Mattifying', 'Cleansing', 'Cooling', 'Pores'],
    imageUrl: '/products/earth.jpg',
    lifestyleImageUrl: '/products/earth-glow-lifestyle.webp',
    gallery: ['/products/earth.jpg', '/products/earth-glow-lifestyle.webp'],
    isCombo: false,
    featured: true,
    variants: [
      { id: 'var-earth-50', label: '50 g', price: 299, sku: 'NS-NG-EG50' },
      { id: 'var-earth-100', label: '100 g', price: 499, sku: 'NS-NG-EG100' },
    ],
    rating: 5,
    reviewCount: 9,
  },
  {
    id: 'prod-beet-glow',
    slug: 'beet-glow',
    name: 'Beet Glow',
    category: 'nutraglow',
    subtitle: 'Scrub and face mask, 50 g',
    description:
      'Natural beetroot powder enriched face mask for an even complexion, healthy blush and rich antioxidant nourishment.',
    benefits: [
      'Provides rich antioxidants from pure beetroot',
      'Helps even out patchy skin tone',
      'Promotes natural rosy glow',
      'Mild natural polishing action',
    ],
    howToUse:
      'Mix 1 tsp with yogurt or rose water. Apply evenly for 10 minutes and rinse gently.',
    ingredients: '100% pure dried beetroot powder, rose petal powder, kaolin clay.',
    concerns: ['dull', 'tan'],
    helpsWith: ['Revitalising', 'Rosy', 'Exfoliation', 'Antioxidants', 'Freshness'],
    imageUrl: '/products/beet.jpg',
    lifestyleImageUrl: '/products/beet-glow-lifestyle.webp',
    gallery: ['/products/beet.jpg', '/products/beet-glow-lifestyle.webp'],
    isCombo: false,
    featured: true,
    variants: [
      { id: 'var-beet-50', label: '50 g', price: 499, sku: 'NS-NG-BG50' },
    ],
    rating: 5,
    reviewCount: 8,
  },
  {
    id: 'prod-citrus-glow',
    slug: 'citrus-glow',
    name: 'Citrus Glow',
    category: 'nutraglow',
    subtitle: 'Scrub and face mask, 50 g',
    description:
      'Sun-dried orange peel and citrus face scrub for deep pore cleansing, removing sun tan and revitalising fatigued skin.',
    benefits: [
      'Natural vitamin C boost for brightening',
      'Deeply cleanses pores and lifts daily dirt',
      'Gentle astringent properties for radiant freshness',
    ],
    howToUse:
      'Mix 1 tsp with rose water or raw milk. Gently massage in circular motions, leave for 5 minutes, and rinse.',
    ingredients: 'Sun-dried orange peel powder, lemon peel, sandalwood, chickpea flour.',
    concerns: ['tan', 'oily', 'dull'],
    helpsWith: ['Oil-control', 'Brightening', 'Exfoliation', 'Pigmentation', 'Refreshing'],
    imageUrl: '/products/citrus.jpg',
    lifestyleImageUrl: '/products/citrus-glow-lifestyle.webp',
    gallery: ['/products/citrus.jpg', '/products/citrus-glow-lifestyle.webp'],
    isCombo: false,
    featured: true,
    variants: [
      { id: 'var-citrus-50', label: '50 g', price: 499, sku: 'NS-NG-CG50' },
    ],
    rating: 5,
    reviewCount: 11,
  },
  {
    id: 'prod-golden-glow',
    slug: 'golden-glow',
    name: 'Golden Glow',
    category: 'nutraglow',
    subtitle: 'Haldi scrub and face mask, 50 g',
    description:
      'Organic Kasturi and wild haldi mask specially formulated to calm breakouts, brighten skin tone, and restore natural clarity without harsh staining.',
    benefits: [
      'Soothes acne-prone skin with natural anti-inflammatory curcumin',
      'Helps lighten blemishes and acne marks',
      'Imparts a healthy golden brightness',
    ],
    howToUse:
      'Mix 1 tsp with milk, aloe vera or rose water. Apply for 10–12 minutes. Rinse with cold water.',
    ingredients: 'Wild organic turmeric (Kasturi Manjal), sandalwood, besan.',
    concerns: ['acne', 'tan', 'dull'],
    helpsWith: ['Brightening', 'Even-toned', 'Exfoliation', 'Radiance', 'Soothing'],
    imageUrl: '/products/golden.jpg',
    lifestyleImageUrl: '/products/golden-glow-lifestyle.webp',
    gallery: ['/products/golden.jpg', '/products/golden-glow-lifestyle.webp'],
    isCombo: false,
    featured: true,
    variants: [
      { id: 'var-golden-50', label: '50 g', price: 499, sku: 'NS-NG-GG50' },
    ],
    rating: 5,
    reviewCount: 15,
  },
  {
    id: 'prod-turmeric-powder',
    slug: 'turmeric-powder',
    name: 'Turmeric Powder',
    category: 'nutrahealth',
    subtitle: 'Organic haldi',
    description:
      '100% natural, finely ground, for cooking and daily wellness; no artificial colours, preservatives or additives. Rich in active curcumin for natural immunity.',
    benefits: [
      'Potent antioxidant and immune booster',
      'Supports healthy digestion and joint mobility',
      'Ideal for golden milk and daily wellness tonics',
    ],
    howToUse:
      'Use ¼–½ tsp daily in warm milk, tea, or cooking. Caution: consult a physician if pregnant, breastfeeding or on blood thinners.',
    ingredients: '100% organic turmeric root powder.',
    concerns: ['immunity', 'golden-milk', 'digestion'],
    helpsWith: ['Antioxidants', 'Wellbeing', 'Inflammation', 'Immunity', 'Vitality'],
    imageUrl: '/products/turmeric.jpg',
    lifestyleImageUrl: '/products/turmeric-powder-lifestyle.webp',
    gallery: ['/products/turmeric.jpg', '/products/turmeric-powder-lifestyle.webp'],
    isCombo: false,
    featured: true,
    variants: [
      { id: 'var-turmeric-50', label: '50 g', price: 349, sku: 'NS-NH-TP50' },
      { id: 'var-turmeric-100', label: '100 g', price: 499, sku: 'NS-NH-TP100' },
    ],
    rating: 5,
    reviewCount: 6,
  },
  {
    id: 'prod-ginger-powder',
    slug: 'ginger-powder',
    name: 'Ginger Powder',
    category: 'nutrahealth',
    subtitle: 'Organic, 30 g',
    description:
      'Stone-ground aromatic dried ginger powder. Known to soothe the digestive system, warm the body, and support respiratory health.',
    benefits: [
      'Aids digestion and alleviates gut discomfort',
      'Natural warming properties for seasonal wellness',
      'Rich in gingerols and essential nutrients',
    ],
    howToUse:
      'Add a pinch to hot water, kahwa, herbal tea, or cooking recipes daily.',
    ingredients: '100% organic dried ginger root powder.',
    concerns: ['digestion', 'immunity'],
    helpsWith: ['Digestion', 'Circulation', 'Warming', 'Comfort', 'Flavour'],
    imageUrl: '/products/ginger.jpg',
    lifestyleImageUrl: '/products/ginger-powder-lifestyle.webp',
    gallery: ['/products/ginger.jpg', '/products/ginger-powder-lifestyle.webp'],
    isCombo: false,
    featured: true,
    variants: [
      { id: 'var-ginger-30', label: '30 g', price: 499, sku: 'NS-NH-GP30' },
    ],
    rating: 5,
    reviewCount: 7,
  },
  {
    id: 'prod-beetroot-powder',
    slug: 'beetroot-powder',
    name: 'Beetroot Powder',
    category: 'nutrahealth',
    subtitle: 'Organic, 100 g',
    description:
      'Pure dehydrated beetroot powder packed with natural nitrates, iron, and potassium to enhance stamina, circulation, and vitality.',
    benefits: [
      'Boosts stamina and cardiovascular performance',
      'Supports natural blood circulation and iron levels',
      'Nutrient-dense addition to smoothies and water',
    ],
    howToUse:
      'Mix 1 teaspoon into water, juice, or morning smoothies 30 minutes before exercise or breakfast.',
    ingredients: '100% dehydrated organic beetroot powder.',
    concerns: ['energy'],
    helpsWith: ['Stamina', 'Energy', 'Circulation', 'Antioxidants', 'Vitality'],
    imageUrl: '/products/beetroot.jpg',
    lifestyleImageUrl: '/products/beetroot-powder-lifestyle.webp',
    gallery: ['/products/beetroot.jpg', '/products/beetroot-powder-lifestyle.webp'],
    isCombo: false,
    featured: true,
    variants: [
      { id: 'var-beetroot-100', label: '100 g', price: 799, sku: 'NS-NH-BP100' },
    ],
    rating: 5,
    reviewCount: 9,
  },
  {
    id: 'prod-moringa-capsules',
    slug: 'moringa-capsules',
    name: 'Moringa Powder Capsules',
    category: 'nutrahealth',
    subtitle: '50 capsules',
    description:
      'Organic Moringa oleifera leaf powder in easy vegetarian capsules. Packed with amino acids, calcium, iron, and vitamin A for daily natural vitality.',
    benefits: [
      'Natural whole-food multivitamin booster',
      'Sustained physical and mental energy without caffeine',
      'Enhances natural immunity and vitality',
    ],
    howToUse:
      'Take 1 to 2 capsules daily with water after meals.',
    ingredients: '100% pure organic moringa leaf powder, vegetable cellulose capsule.',
    concerns: ['energy', 'immunity'],
    helpsWith: ['Energy', 'Vitamins', 'Minerals', 'Immunity', 'Nutrition'],
    imageUrl: '/products/moringa.jpg',
    lifestyleImageUrl: '/products/moringa-capsules-lifestyle.webp',
    gallery: ['/products/moringa.jpg', '/products/moringa-capsules-lifestyle.webp'],
    isCombo: false,
    featured: true,
    variants: [
      { id: 'var-moringa-50', label: '50 caps', price: 699, sku: 'NS-NH-MC50' },
    ],
    rating: 5,
    reviewCount: 12,
  },
  {
    id: 'prod-herbal-bliss-tea',
    slug: 'herbal-bliss-tea',
    name: 'Herbal Bliss Tea',
    category: 'nutrahealth',
    subtitle: 'Organic herbal blend, 50 g',
    description:
      'Caffeine-free soothing botanical tea blend crafted with traditional herbs to relax the mind, ease digestion, and encourage restful sleep.',
    benefits: [
      'Caffeine-free evening relaxation',
      'Calms digestive tension after meals',
      '100% whole herbs without artificial flavouring',
    ],
    howToUse:
      'Steep 1 tsp in boiling water for 5–7 minutes. Strain and enjoy warm with a drop of honey if desired.',
    ingredients: 'Chamomile, lemongrass, fennel seeds, mint leaves, licorice root.',
    concerns: ['digestion'],
    helpsWith: ['Relaxation', 'Digestion', 'Calm', 'Detox', 'Sleep'],
    badge: 'New',
    imageUrl: '/products/tea.jpg',
    lifestyleImageUrl: '/products/herbal-bliss-tea-lifestyle.webp',
    gallery: ['/products/tea.jpg', '/products/herbal-bliss-tea-lifestyle.webp'],
    isCombo: false,
    featured: true,
    variants: [
      { id: 'var-tea-50', label: '50 g', price: 699, sku: 'NS-NH-HBT50' },
    ],
    rating: 5,
    reviewCount: 5,
  },
  {
    id: 'prod-5-shades-of-glow',
    slug: '5-shades-of-glow',
    name: '5 Shades of Glow',
    category: 'combos',
    subtitle: 'All 5 NutraGlow masks, gift box',
    description:
      'The complete NutraStation glow experience in one luxury gift box. Includes Dust Glow, Earth Glow, Beet Glow, Citrus Glow, and Golden Glow for every skincare mood.',
    benefits: [
      'All 5 signature facial blends in one gift set',
      'Tailored routines for tan removal, deep cleansing, and bridal radiance',
      'Free nationwide delivery included',
      'Save 20% compared to individual purchase',
    ],
    howToUse:
      'Rotate masks throughout the week: Earth Glow for oily days, Dust Glow before weekends, and Citrus Glow for midweek refreshment.',
    ingredients:
      'Dust Glow (50g), Earth Glow (50g), Beet Glow (50g), Citrus Glow (50g), Golden Glow (50g).',
    concerns: ['tan', 'oily', 'acne', 'dull'],
    helpsWith: ['Brightening', 'Refreshing', 'Cleansing', 'Glow', 'Detox'],
    badge: 'Save 20%',
    imageUrl: '/products/5-shades-of-glow.jpg',
    lifestyleImageUrl: '/products/5-shades-of-glow-lifestyle.webp',
    gallery: ['/products/5-shades-of-glow.jpg', '/products/5-shades-of-glow-lifestyle.webp'],
    isCombo: true,
    comboItems: ['dust-glow', 'earth-glow', 'beet-glow', 'citrus-glow', 'golden-glow'],
    featured: true,
    variants: [
      {
        id: 'var-combo-glow',
        label: 'Box',
        price: 1999,
        compareAtPrice: 2499,
        sku: 'NS-CB-5SG',
      },
    ],
    rating: 5,
    reviewCount: 18,
  },
  {
    id: 'prod-5-roots-of-wellness',
    slug: '5-roots-of-wellness',
    name: '5 Roots of Wellness',
    category: 'combos',
    subtitle: '5 NutraHealth essentials, gift box',
    description:
      'Five daily superfoods for whole-body vitality. Features organic Turmeric, Ginger, Beetroot, Moringa Capsules, and Herbal Bliss Tea in a beautiful gift box.',
    benefits: [
      'Complete herbal wellness ritual for the family',
      'Immunity, stamina, digestion and calm covered',
      'Free nationwide delivery included',
      'Save 33% compared to individual purchase',
    ],
    howToUse:
      'Enjoy morning moringa capsules, afternoon beetroot juice, evening herbal bliss tea, and bedtime golden milk with organic turmeric.',
    ingredients:
      'Turmeric Powder (50g), Ginger Powder (30g), Beetroot Powder (100g), Moringa Capsules (50 caps), Herbal Bliss Tea (50g).',
    concerns: ['immunity', 'digestion', 'energy', 'golden-milk'],
    helpsWith: ['Immunity', 'Energy', 'Digestion', 'Detox', 'Wellness'],
    badge: 'Save 33%',
    imageUrl: '/products/5-roots-of-wellness.jpg',
    lifestyleImageUrl: '/products/5-roots-of-wellness-lifestyle.webp',
    gallery: ['/products/5-roots-of-wellness.jpg', '/products/5-roots-of-wellness-lifestyle.webp'],
    isCombo: true,
    comboItems: [
      'turmeric-powder',
      'ginger-powder',
      'beetroot-powder',
      'moringa-capsules',
      'herbal-bliss-tea',
    ],
    featured: true,
    variants: [
      {
        id: 'var-combo-wellness',
        label: 'Box',
        price: 1999,
        compareAtPrice: 2999,
        sku: 'NS-CB-5RW',
      },
    ],
    rating: 5,
    reviewCount: 22,
  },
  {
    id: 'prod-everyday-energy-pack',
    slug: 'everyday-energy-pack',
    name: 'The Everyday Energy Pack',
    category: 'combos',
    subtitle: 'Buy 2 Get 1 Free — buy Beetroot + Moringa; get Turmeric FREE',
    description:
      'The Everyday Energy Pack brings together three of our best-selling superfoods in one box: Organic Beetroot Powder (100g) for stamina, energy and circulation, Organic Turmeric Powder (100g) for immunity and everyday wellness, and Organic Moringa Capsules (50 capsules) for daily nutrition and vitality. 100% organic, no artificial colours, preservatives or additives. Mix 1 teaspoon of beetroot or turmeric powder into water, smoothies or juices, and take moringa capsules daily as part of your routine.',
    benefits: [
      'Beetroot powder for stamina, energy and circulation',
      'Turmeric powder for immunity and everyday wellness',
      'Moringa capsules for daily nutrition and vitality',
      '100% organic, with no artificial colours, preservatives or additives',
    ],
    howToUse:
      'Mix 1 teaspoon of beetroot or turmeric powder into water, smoothies or juices, and take moringa capsules daily as part of your routine.',
    ingredients:
      'Organic Beetroot Powder (100g), Organic Turmeric Powder (100g), Organic Moringa Capsules (50 capsules).',
    concerns: ['energy', 'immunity'],
    helpsWith: ['Energy', 'Stamina', 'Immunity', 'Vitality', 'Wellness'],
    badge: 'Save 25%',
    imageUrl: '/products/everyday-energy-pack.jpg',
    lifestyleImageUrl: '/products/everyday-energy-pack-lifestyle.jpg',
    gallery: [
      '/products/everyday-energy-pack.jpg',
      '/products/everyday-energy-pack-lifestyle.jpg',
      '/products/everyday-energy-pack-beetroot.jpg',
      '/products/everyday-energy-pack-turmeric.jpg',
      '/products/everyday-energy-pack-moringa.jpg',
    ],
    isCombo: true,
    comboItems: ['beetroot-powder', 'turmeric-powder', 'moringa-capsules'],
    featured: true,
    variants: [
      {
        id: 'var-everyday-energy-pack',
        label: 'Pack',
        price: 1499,
        compareAtPrice: 2000,
        sku: 'NS-CB-EEP',
      },
    ],
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    eyebrow: 'NutraHealth',
    title: 'Superfoods for everyday',
    subtitle:
      '100% organic beetroot, turmeric and moringa, made in Pakistan.',
    ctaLabel: 'Shop NutraHealth',
    ctaHref: '/collections/nutrahealth',
    imageUrl: '/hero/nutrahealth-hero-banner-01.webp',
    mobileImageUrl: '/hero/slidem-2-nutrahealth.webp',
  },
  {
    id: 1,
    eyebrow: 'NutraGlow',
    title: 'Glow that grows from the earth',
    subtitle:
      'Ubtans and clay masks made in Pakistan from whole natural ingredients.',
    ctaLabel: 'Shop NutraGlow',
    ctaHref: '/collections/nutraglow',
    imageUrl: '/hero/slide-1-nutraglow.webp',
    mobileImageUrl: '/hero/slidem-1-nutraglow.webp',
  },
  {
    id: 2,
    eyebrow: 'NutraHealth',
    title: 'Superfoods for every day',
    subtitle:
      'Organic turmeric, ginger, beetroot, moringa and herbal tea.',
    ctaLabel: 'Shop NutraHealth',
    ctaHref: '/collections/nutrahealth',
    imageUrl: '/hero/slide-2-nutrahealth.webp',
    mobileImageUrl: '/hero/slidem-2-nutrahealth.webp',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Ayesha K.',
    city: 'Lahore',
    rating: 5,
    body: 'The Dust Glow ubtan gave my skin an instant glow before my cousin’s wedding. Completely natural and smells so pure.',
    productName: 'Dust Glow (Ubtan)',
  },
  {
    id: 'rev-2',
    name: 'Zainab M.',
    city: 'Karachi',
    rating: 5,
    body: 'Earth Glow is the best Multani Mitti I have used in Pakistan. Cleansed my pores and kept shine away through Karachi summer.',
    productName: 'Earth Glow (Multani Mitti)',
  },
  {
    id: 'rev-3',
    name: 'Bilal R.',
    city: 'Islamabad',
    rating: 5,
    body: 'Turmeric powder has become part of my nightly golden milk routine. The difference in freshness compared to store brands is night and day.',
    productName: 'Turmeric Powder',
  },
];

export const WHY_BLOCKS = [
  {
    number: '01',
    title: '100% natural',
    body: 'Whole herbs, roots and clays. No added colour, fragrance or fillers.',
  },
  {
    number: '02',
    title: 'Small batches',
    body: 'Sun-dried, stone-ground and packed fresh in Pakistan.',
  },
  {
    number: '03',
    title: 'Vegan and cruelty free',
    body: 'Plant-based, never tested on animals, non GMO.',
  },
  {
    number: '04',
    title: 'Pay on delivery',
    body: 'Cash on Delivery nationwide, with WhatsApp support every day.',
  },
];

export const CONCERNS = [
  { label: 'Tan removal', query: 'tan' },
  { label: 'Oily skin', query: 'oily' },
  { label: 'Acne-prone', query: 'acne' },
  { label: 'Dull skin', query: 'dull' },
  { label: 'Immunity', query: 'immunity' },
  { label: 'Digestion', query: 'digestion' },
  { label: 'Energy', query: 'energy' },
  { label: 'Golden milk', query: 'golden-milk' },
];

export const BENEFIT_PILLS = [
  { label: 'Vegan', icon: '/icons/vegan.svg' },
  { label: 'Cruelty free', icon: '/icons/cruelty-free.svg' },
  { label: 'Natural ingredients', icon: '/icons/natural-ingredients.svg' },
  { label: 'Non GMO', icon: '/icons/non-gmo.svg' },
  { label: 'Organic', icon: '/icons/organic.svg' },
];

export const UGC_REELS: UGCReel[] = [
  {
    id: 'reel-1',
    instagramUrl: 'https://www.instagram.com/nutrastation.co/reel/Db5cwjcNeAZ/',
    reelId: 'Db5cwjcNeAZ',
    posterUrl: '/reels/reel-1.jpg',
    videoUrl: '/reels/reel-1.mp4',
    audioUrl: '/reels/reel-1.m4a',
    productSlug: 'herbal-bliss-tea',
  },
  {
    id: 'reel-2',
    instagramUrl: 'https://www.instagram.com/nutrastation.co/reel/DbVd1idNlGG/',
    reelId: 'DbVd1idNlGG',
    posterUrl: '/reels/reel-2.jpg',
    videoUrl: '/reels/reel-2.mp4',
    audioUrl: '/reels/reel-2.m4a',
    productSlug: '5-roots-of-wellness',
  },
  {
    id: 'reel-3',
    instagramUrl: 'https://www.instagram.com/nutrastation.co/reel/DbOkXfNNN9N/',
    reelId: 'DbOkXfNNN9N',
    posterUrl: '/reels/reel-3.jpg',
    videoUrl: '/reels/reel-3.mp4',
    audioUrl: '/reels/reel-3.m4a',
    productSlug: '5-shades-of-glow',
  },
  {
    id: 'reel-4',
    instagramUrl: 'https://www.instagram.com/nutrastation.co/reel/DbEFPFySKFY/',
    reelId: 'DbEFPFySKFY',
    posterUrl: '/reels/reel-4.jpg',
    videoUrl: '/reels/reel-4.mp4',
    audioUrl: '/reels/reel-4.m4a',
    productSlug: 'turmeric-powder',
  },
  {
    id: 'reel-5',
    instagramUrl: 'https://www.instagram.com/nutrastation.co/reel/DayZlBUN2vB/',
    reelId: 'DayZlBUN2vB',
    posterUrl: '/reels/reel-5.jpg',
    videoUrl: '/reels/reel-5.mp4',
    audioUrl: '/reels/reel-5.m4a',
    productSlug: 'dust-glow',
  },
  {
    id: 'reel-6',
    instagramUrl: 'https://www.instagram.com/nutrastation.co/reel/Daf0s4gS5m8/',
    reelId: 'Daf0s4gS5m8',
    posterUrl: '/reels/reel-6.jpg',
    videoUrl: '/reels/reel-6.mp4',
    audioUrl: '/reels/reel-6.m4a',
    productSlug: 'dust-glow',
  },
  {
    id: 'reel-7',
    instagramUrl: 'https://www.instagram.com/nutrastation.co/reel/DaC4nN4tSWe/',
    reelId: 'DaC4nN4tSWe',
    posterUrl: '/reels/reel-7.jpg',
    videoUrl: '/reels/reel-7.mp4',
    audioUrl: '/reels/reel-7.m4a',
    productSlug: 'moringa-capsules',
  },
  {
    id: 'reel-8',
    instagramUrl: 'https://www.instagram.com/nutrastation.co/reel/DZ2pWqYtWel/',
    reelId: 'DZ2pWqYtWel',
    posterUrl: '/reels/reel-8.jpg',
    videoUrl: '/reels/reel-8.mp4',
    audioUrl: '/reels/reel-8.m4a',
    productSlug: 'beetroot-powder',
  },
  {
    id: 'reel-9',
    instagramUrl: 'https://www.instagram.com/nutrastation.co/reel/DZ0wQQDt_0P/',
    reelId: 'DZ0wQQDt_0P',
    posterUrl: '/reels/reel-9.jpg',
    videoUrl: '/reels/reel-9.mp4',
    audioUrl: '/reels/reel-9.m4a',
    productSlug: 'earth-glow',
  },
  {
    id: 'reel-10',
    instagramUrl: 'https://www.instagram.com/nutrastation.co/reel/DZxoGEcyqNl/',
    reelId: 'DZxoGEcyqNl',
    posterUrl: '/reels/reel-10.jpg',
    videoUrl: '/reels/reel-10.mp4',
    audioUrl: '/reels/reel-10.m4a',
    productSlug: 'beet-glow',
  },
];
