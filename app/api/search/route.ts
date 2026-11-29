import { NextRequest, NextResponse } from 'next/server';
import { searchProducts } from '@/lib/search';
import { PRODUCTS } from '@/lib/seed-data';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const q = searchParams.get('q') || '';
  const limit = parseInt(searchParams.get('limit') || '12', 10);

  const results = searchProducts(q, PRODUCTS).slice(0, limit);

  return NextResponse.json({
    results,
    total: results.length,
    query: q,
  });
}
