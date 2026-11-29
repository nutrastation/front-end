import {
  PRODUCTS,
  CATEGORIES,
  HERO_SLIDES,
  REVIEWS,
  UGC_REELS,
  Product,
  Category,
  HeroSlide,
  Review,
  UGCReel,
} from '@/lib/seed-data';
import { searchProducts } from '@/lib/search';

export async function getCategories(): Promise<Category[]> {
  return CATEGORIES;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const cat = CATEGORIES.find((c) => c.slug === slug);
  return cat || null;
}

export interface GetProductsOptions {
  category?: string;
  concern?: string;
  query?: string;
  sort?: 'featured' | 'price-asc' | 'price-desc' | 'newest';
  limit?: number;
}

export async function getProducts(options?: GetProductsOptions): Promise<Product[]> {
  let list = [...PRODUCTS];

  if (options?.query && options.query.trim()) {
    list = searchProducts(options.query.trim(), list);
  }

  if (options?.category && options.category !== 'all') {
    list = list.filter((p) => p.category === options.category);
  }

  if (options?.concern) {
    const concernKey = options.concern.toLowerCase();
    list = list.filter((p) =>
      p.concerns.some((c) => c.toLowerCase().includes(concernKey))
    );
  }

  if (options?.sort) {
    switch (options.sort) {
      case 'price-asc':
        list.sort((a, b) => a.variants[0].price - b.variants[0].price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.variants[0].price - a.variants[0].price);
        break;
      case 'newest':
        list.reverse();
        break;
      case 'featured':
      default:
        list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }
  }

  if (options?.limit) {
    list = list.slice(0, options.limit);
  }

  return list;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const prod = PRODUCTS.find((p) => p.slug === slug);
  return prod || null;
}

export async function getHeroSlides(): Promise<HeroSlide[]> {
  return HERO_SLIDES;
}

export async function getApprovedReviews(): Promise<Review[]> {
  return REVIEWS;
}

export async function getUGCReels(): Promise<UGCReel[]> {
  return UGC_REELS;
}

export async function validateDiscountCode(code: string): Promise<{
  valid: boolean;
  type?: 'fixed' | 'percent';
  value?: number;
  message?: string;
}> {
  const clean = code.trim().toUpperCase();
  if (clean === 'NUTRA10') {
    return { valid: true, type: 'percent', value: 10 };
  }
  if (clean === 'GLOW200') {
    return { valid: true, type: 'fixed', value: 200 };
  }
  return { valid: false, message: 'Invalid or expired discount code' };
}
