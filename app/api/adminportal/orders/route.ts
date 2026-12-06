import { NextRequest, NextResponse } from 'next/server';
import { getAllOrders, isOrdersDatabaseConnected } from '@/lib/orders-store';
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSessionToken(token);

  if (!session) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401, headers: { 'Cache-Control': 'no-store, private' } }
    );
  }

  try {
    const orders = await getAllOrders();
    const databaseConnected = isOrdersDatabaseConnected();
    return NextResponse.json(
      {
        success: true,
        orders,
        databaseConnected,
        syncedAt: new Date().toISOString(),
      },
      { headers: { 'Cache-Control': 'no-store, private' } }
    );
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Failed to load orders';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500, headers: { 'Cache-Control': 'no-store, private' } }
    );
  }
}
