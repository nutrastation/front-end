import { NextRequest, NextResponse } from 'next/server';
import { checkoutFormSchema } from '@/lib/validators';
import { PRODUCTS } from '@/lib/seed-data';
import { calculateCartTotals } from '@/lib/pricing';
import { createOrder } from '@/lib/orders-store';
import { recordFormSubmission } from '@/lib/submissions-store';
import { validateDiscountCode } from '@/lib/data/products';
import { markAbandonedCheckoutConverted } from '@/lib/abandoned-checkouts-store';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      customer,
      items,
      discountCode,
      checkoutSessionId,
    } = body;

    // 1. Validate customer checkout details
    const parsedCustomer = checkoutFormSchema.safeParse(customer);
    if (!parsedCustomer.success) {
      const firstIssue = parsedCustomer.error.issues[0]?.message;
      return NextResponse.json(
        {
          success: false,
          error: firstIssue || 'Invalid customer information',
          details: parsedCustomer.error.flatten(),
        },
        { status: 400 }
      );
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Your cart is empty' },
        { status: 400 }
      );
    }

    // 2. Server-side price recalculation (§5.4: never trust client prices)
    const verifiedItems: {
      productId: string;
      variantId: string;
      name: string;
      variantLabel: string;
      unitPrice: number;
      qty: number;
      isCombo: boolean;
    }[] = [];

    for (const item of items) {
      const product = PRODUCTS.find((p) => p.id === item.id || p.slug === item.slug);
      if (!product) {
        return NextResponse.json(
          { success: false, error: `Product not found: ${item.name || item.id}` },
          { status: 400 }
        );
      }

      const variant =
        product.variants.find((v) => v.id === item.variantId) || product.variants[0];

      const qty = Math.max(1, parseInt(item.qty, 10) || 1);

      verifiedItems.push({
        productId: product.id,
        variantId: variant.id,
        name: product.name,
        variantLabel: variant.label,
        unitPrice: variant.price, // Trust ONLY server catalogue price
        qty,
        isCombo: product.isCombo,
      });
    }

    // 3. Discount code verification
    let discountCodeValue = 0;
    let discountCodeType: 'fixed' | 'percent' = 'fixed';

    if (discountCode) {
      const discountCheck = await validateDiscountCode(discountCode);
      if (discountCheck.valid) {
        discountCodeValue = discountCheck.value || 0;
        discountCodeType = discountCheck.type || 'fixed';
      }
    }

    // 4. Calculate accurate totals with pricing engine
    const totals = calculateCartTotals(
      verifiedItems.map((i) => ({
        unitPrice: i.unitPrice,
        qty: i.qty,
        isCombo: i.isCombo,
      })),
      discountCodeValue,
      discountCodeType
    );

    // 5. Create Order
    const cust = parsedCustomer.data;
    const order = await createOrder({
      status: 'pending',
      paymentMethod: 'cod',
      phone: cust.phone,
      email: cust.email || undefined,
      firstName: cust.firstName,
      lastName: cust.lastName || undefined,
      address: cust.address,
      address2: cust.address2 || undefined,
      city: cust.city,
      postalCode: cust.postalCode || undefined,
      subtotal: totals.subtotal,
      discount: totals.totalDiscount,
      shipping: totals.shipping,
      total: totals.total,
      discountCode: discountCode || undefined,
      notes: cust.notes || undefined,
      items: verifiedItems,
    });

    try {
      await markAbandonedCheckoutConverted({
        checkoutSessionId:
          typeof checkoutSessionId === 'string' && checkoutSessionId.trim()
            ? checkoutSessionId.trim()
            : undefined,
        phone: order.phone,
        orderId: order.id,
        orderNumber: order.orderNumber,
      });
    } catch (convErr) {
      console.error('markAbandonedCheckoutConverted error:', convErr);
    }

    await recordFormSubmission({
      formType: 'checkout',
      sourcePath: '/checkout',
      name: [order.firstName, order.lastName].filter(Boolean).join(' '),
      email: order.email,
      phone: order.phone,
      subject: `Checkout Order ${order.orderNumber}`,
      message: order.notes,
      payload: {
        orderNumber: order.orderNumber,
        firstName: order.firstName,
        lastName: order.lastName,
        phone: order.phone,
        email: order.email,
        address: order.address,
        address2: order.address2,
        city: order.city,
        postalCode: order.postalCode,
        discountCode: order.discountCode,
        notes: order.notes,
        total: order.total,
        items: order.items.map((item) => ({
          name: item.name,
          variantLabel: item.variantLabel,
          unitPrice: item.unitPrice,
          qty: item.qty,
        })),
      },
    });

    return NextResponse.json({
      success: true,
      orderNumber: order.orderNumber,
      orderId: order.id,
      total: order.total,
      order,
    });
  } catch (error: unknown) {
    console.error('API /api/orders error:', error);
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
