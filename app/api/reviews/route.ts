import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS } from '@/lib/seed-data';
import { reviewSchema } from '@/lib/validators';
import {
  createProductReview,
  getApprovedReviewsForProduct,
} from '@/lib/reviews-store';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const productId = (searchParams.get('productId') || '').trim();
  const productSlug = (searchParams.get('productSlug') || '').trim();

  const product = PRODUCTS.find(
    (p) => p.id === productId || p.slug === productSlug
  );
  if (!product) {
    return NextResponse.json(
      { success: false, error: 'Product not found' },
      { status: 404 }
    );
  }

  const reviews = await getApprovedReviewsForProduct(
    product.id,
    product.slug,
    product.name
  );
  return NextResponse.json({ success: true, reviews });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = reviewSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message;
      return NextResponse.json(
        {
          success: false,
          error: firstError || 'Please check your review fields.',
        },
        { status: 400 }
      );
    }

    const { productId, productSlug, name, city, rating, title, body: reviewBody } =
      parsed.data;

    const product = PRODUCTS.find(
      (p) => p.id === productId || p.slug === productSlug
    );
    if (!product) {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }

    const review = await createProductReview({
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      name,
      city,
      rating,
      title,
      body: reviewBody,
    });

    return NextResponse.json({ success: true, review }, { status: 201 });
  } catch (err) {
    console.error('API /api/reviews POST error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to submit review. Please try again.' },
      { status: 500 }
    );
  }
}
