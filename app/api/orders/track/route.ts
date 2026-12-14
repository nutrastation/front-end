import { NextRequest, NextResponse } from 'next/server';
import { getOrderByNumber } from '@/lib/orders-store';

function normalizeLastDigits(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return digits.slice(-7);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const orderNumber = String(body?.orderNumber || '')
      .replace(/^#/, '')
      .trim()
      .toUpperCase();
    const phone = String(body?.phone || '').trim();

    if (!orderNumber || !phone) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please enter both your order number and mobile number.',
        },
        { status: 400 }
      );
    }

    const inputLast7 = normalizeLastDigits(phone);
    if (inputLast7.length < 7) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please enter a valid mobile number (at least 7 digits).',
        },
        { status: 400 }
      );
    }

    const order = await getOrderByNumber(orderNumber);
    if (!order || normalizeLastDigits(order.phone) !== inputLast7) {
      return NextResponse.json(
        {
          success: false,
          error:
            'No matching order was found. Check your order number (e.g. NS1005) and mobile number, or contact us on WhatsApp.',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      order: {
        orderNumber: order.orderNumber,
        status: order.status,
        city: order.city,
        estimatedDelivery: order.estimatedDelivery,
        total: order.total,
        createdAt: order.createdAt,
        itemsCount: order.items.reduce((sum, i) => sum + i.qty, 0),
        items: order.items.map((i) => ({
          name: i.name,
          variantLabel: i.variantLabel,
          qty: i.qty,
        })),
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Unable to check order status right now.' },
      { status: 500 }
    );
  }
}
