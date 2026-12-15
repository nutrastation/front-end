import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS } from '@/lib/seed-data';
import { calculateCartTotals } from '@/lib/pricing';
import { validateDiscountCode } from '@/lib/data/products';
import {
  AbandonedCheckoutItem,
  isCapturableCheckoutPhone,
} from '@/lib/abandoned-checkout';
import { upsertAbandonedCheckout } from '@/lib/abandoned-checkouts-store';

export const dynamic = 'force-dynamic';

function cleanOptionalText(val: unknown, maxLen = 300): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const checkoutSessionId = cleanOptionalText(body?.checkoutSessionId, 120);
    if (!checkoutSessionId || checkoutSessionId.length < 8) {
      return NextResponse.json(
        { success: false, error: 'Missing or invalid checkoutSessionId' },
        { status: 400, headers: { 'Cache-Control': 'no-store, private' } }
      );
    }

    const phone = cleanOptionalText(body?.phone, 40);
    if (!isCapturableCheckoutPhone(phone)) {
      return NextResponse.json(
        { success: false, error: 'A valid Pakistani or international phone number is required' },
        { status: 400, headers: { 'Cache-Control': 'no-store, private' } }
      );
    }

    const rawItems = body?.items;
    if (!Array.isArray(rawItems) || rawItems.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Cart is empty' },
        { status: 400, headers: { 'Cache-Control': 'no-store, private' } }
      );
    }

    // Recalculate prices and totals strictly on the server
    const verifiedItems: (AbandonedCheckoutItem & { isCombo: boolean })[] = [];

    for (const item of rawItems) {
      const product = PRODUCTS.find(
        (p) => p.id === item?.id || p.id === item?.productId || p.slug === item?.slug
      );
      if (!product) {
        return NextResponse.json(
          { success: false, error: 'Invalid cart item' },
          { status: 400, headers: { 'Cache-Control': 'no-store, private' } }
        );
      }

      const variant =
        product.variants.find((v) => v.id === item?.variantId) ||
        product.variants[0];
      const qty = Math.max(1, parseInt(String(item?.qty ?? 1), 10) || 1);

      verifiedItems.push({
        productId: product.id,
        variantId: variant.id,
        name: product.name,
        variantLabel: variant.label,
        unitPrice: variant.price,
        qty,
        isCombo: product.isCombo,
      });
    }

    let discountCodeValue = 0;
    let discountCodeType: 'fixed' | 'percent' = 'fixed';
    const discountCode = cleanOptionalText(body?.discountCode, 40);

    if (discountCode) {
      const discountCheck = await validateDiscountCode(discountCode);
      if (discountCheck.valid) {
        discountCodeValue = discountCheck.value || 0;
        discountCodeType = discountCheck.type || 'fixed';
      }
    }

    const totals = calculateCartTotals(
      verifiedItems.map((i) => ({
        unitPrice: i.unitPrice,
        qty: i.qty,
        isCombo: i.isCombo,
      })),
      discountCodeValue,
      discountCodeType
    );

    const firstName = cleanOptionalText(body?.firstName, 100);
    const lastName = cleanOptionalText(body?.lastName, 100);
    const explicitName = cleanOptionalText(body?.name, 160);
    const name = explicitName || [firstName, lastName].filter(Boolean).join(' ').trim();

    const email = cleanOptionalText(body?.email, 160);
    const addressLine1 = cleanOptionalText(body?.address, 240);
    const addressLine2 = cleanOptionalText(body?.address2, 160);
    const address = addressLine1
      ? [addressLine1, addressLine2].filter(Boolean).join(', ')
      : '';
    const city = cleanOptionalText(body?.city, 80);

    const stored = await upsertAbandonedCheckout({
      checkoutSessionId,
      phone,
      name,
      email: email || undefined,
      address,
      city,
      items: verifiedItems.map(({ isCombo: _isCombo, ...rest }) => rest),
      productAmount: totals.afterDiscount,
      delivery: totals.shipping,
      totalCod: totals.total,
    });

    // Return minimal response so public callers cannot read back stored PII
    return NextResponse.json(
      {
        success: true,
        checkoutSessionId: stored.checkoutSessionId,
        status: stored.status,
      },
      { headers: { 'Cache-Control': 'no-store, private' } }
    );
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Failed to capture checkout';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500, headers: { 'Cache-Control': 'no-store, private' } }
    );
  }
}
