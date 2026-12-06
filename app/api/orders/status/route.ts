import { NextRequest, NextResponse } from 'next/server';
import { updateOrderStatus } from '@/lib/orders-store';
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getSessionCookieOptions,
  verifyAdminSessionToken,
} from '@/lib/admin-auth';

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

    // Refresh sliding 10-minute idle cookie on active mutation
    const freshToken = await createAdminSessionToken(session.sub);
    const isHttps =
      req.nextUrl.protocol === 'https:' ||
      req.headers.get('x-forwarded-proto') === 'https';

    const res = NextResponse.json({ success: updated });
    res.cookies.set(
      ADMIN_SESSION_COOKIE,
      freshToken,
      getSessionCookieOptions(isHttps)
    );
    return res;
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
