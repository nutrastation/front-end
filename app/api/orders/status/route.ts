import { NextRequest, NextResponse } from 'next/server';
import { updateOrderStatus } from '@/lib/orders-store';

export async function POST(req: NextRequest) {
  try {
    const { orderId, status } = await req.json();
    if (!orderId || !status) {
      return NextResponse.json(
        { success: false, error: 'Missing parameters' },
        { status: 400 }
      );
    }

    const updated = await updateOrderStatus(orderId, status);
    return NextResponse.json({ success: updated });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
