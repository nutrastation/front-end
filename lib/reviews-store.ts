import { createAdminClient } from './supabase/admin';
import { PRODUCTS, REVIEWS } from './seed-data';
import { recordFormSubmission } from './submissions-store';

export interface StoredProductReview {
  id: string;
  productId: string;
  productSlug: string;
  productName: string;
  name: string;
  city: string;
  rating: number;
  title?: string;
  body: string;
  approved: boolean;
  createdAt: string;
}

export interface CreateReviewInput {
  productId: string;
  productSlug: string;
  productName: string;
  name: string;
  city: string;
  rating: number;
  title?: string;
  body: string;
}

interface DbReviewRow {
  id: string;
  product_id: string;
  product_slug: string | null;
  product_name: string | null;
  name: string | null;
  city: string | null;
  rating: number | null;
  title: string | null;
  body: string | null;
  approved: boolean | null;
  created_at: string;
}

const inMemoryReviews: StoredProductReview[] = [];

function mapDbReview(row: DbReviewRow): StoredProductReview {
  const matchedProduct = PRODUCTS.find(
    (p) => p.id === row.product_id || p.slug === row.product_slug
  );
  return {
    id: row.id,
    productId: row.product_id,
    productSlug: row.product_slug || matchedProduct?.slug || '',
    productName: row.product_name || matchedProduct?.name || 'NutraStation Product',
    name: row.name || 'Verified Customer',
    city: row.city || 'Pakistan',
    rating: Math.min(5, Math.max(1, Number(row.rating) || 5)),
    title: row.title || undefined,
    body: row.body || '',
    approved: row.approved !== false,
    createdAt: row.created_at,
  };
}

function getEditorialReviewsForProduct(
  productId: string,
  productSlug: string,
  productName: string
): StoredProductReview[] {
  const lowerName = productName.trim().toLowerCase();
  return REVIEWS.filter(
    (r) => r.productName.trim().toLowerCase() === lowerName
  ).map((r) => ({
    id: `seed-${r.id}`,
    productId,
    productSlug,
    productName,
    name: r.name,
    city: r.city,
    rating: r.rating,
    body: r.body,
    approved: true,
    createdAt: '2026-11-01T12:00:00.000Z',
  }));
}

/** Fetches approved customer reviews for a product from Supabase + seeded highlights. */
export async function getApprovedReviewsForProduct(
  productId: string,
  productSlug: string,
  productName: string
): Promise<StoredProductReview[]> {
  const supabase = createAdminClient();
  let dbReviews: StoredProductReview[] = [];

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('approved', true)
        .or(`product_id.eq.${productId},product_slug.eq.${productSlug}`)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Supabase fetch reviews error:', error);
      } else if (Array.isArray(data)) {
        dbReviews = (data as DbReviewRow[]).map(mapDbReview);
      }
    } catch (err) {
      console.error('getApprovedReviewsForProduct failed:', err);
    }
  }

  const memMatches = inMemoryReviews.filter(
    (r) =>
      r.approved && (r.productId === productId || r.productSlug === productSlug)
  );
  const seeded = getEditorialReviewsForProduct(
    productId,
    productSlug,
    productName
  );

  const combined = [...dbReviews, ...memMatches, ...seeded];
  combined.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  return combined;
}

/** Persists a new customer review in Supabase and logs it to adminportal submissions. */
export async function createProductReview(
  input: CreateReviewInput
): Promise<StoredProductReview> {
  const supabase = createAdminClient();
  const cleanTitle = input.title?.trim() || undefined;
  let saved: StoredProductReview | null = null;

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .insert({
          product_id: input.productId,
          product_slug: input.productSlug,
          product_name: input.productName,
          name: input.name.trim(),
          city: input.city.trim(),
          rating: input.rating,
          title: cleanTitle || null,
          body: input.body.trim(),
          approved: true,
        })
        .select()
        .single();

      if (error) {
        console.error('Supabase review insert error:', error);
      } else if (data) {
        saved = mapDbReview(data as DbReviewRow);
      }
    } catch (err) {
      console.error('createProductReview Supabase failed:', err);
    }
  }

  if (!saved) {
    saved = {
      id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      productId: input.productId,
      productSlug: input.productSlug,
      productName: input.productName,
      name: input.name.trim(),
      city: input.city.trim(),
      rating: input.rating,
      title: cleanTitle,
      body: input.body.trim(),
      approved: true,
      createdAt: new Date().toISOString(),
    };
    inMemoryReviews.unshift(saved);
  }

  await recordFormSubmission({
    formType: 'review',
    sourcePath: `/products/${input.productSlug}`,
    name: saved.name,
    subject: `${saved.rating}★ Review · ${saved.productName}`,
    message: saved.title ? `${saved.title} — ${saved.body}` : saved.body,
    payload: {
      reviewId: saved.id,
      productId: saved.productId,
      productSlug: saved.productSlug,
      productName: saved.productName,
      rating: saved.rating,
      city: saved.city,
      title: saved.title,
      body: saved.body,
    },
  });

  return saved;
}
