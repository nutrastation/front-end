import { NextRequest, NextResponse } from 'next/server';
import { updateOrderStatus } from '@/lib/orders-store';
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from '@/lib/admin-auth';

const VALID_STATUSES = new Set([
  'pending',
  'confirmed',
  'dispatched',
  'delivered',
  'cancelled',
  'returned',
]);

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    const session = await verifyAdminSessionToken(token);

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { orderId, status } = await req.json();
    if (!orderId || !status || !VALID_STATUSES.has(status)) {
      return NextResponse.json(
        { success: false, error: 'Invalid or missing parameters' },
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
