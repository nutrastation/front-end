import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getSessionCookieOptions,
  verifyAdminSessionToken,
} from '@/lib/admin-auth';
import {
  deleteAbandonedCheckout,
  getActiveAbandonedCheckouts,
  setAbandonedCheckoutContacted,
} from '@/lib/abandoned-checkouts-store';

export const dynamic = 'force-dynamic';

function buildNoStoreUnauthorized() {
  return NextResponse.json(
    { success: false, error: 'Unauthorized' },
    { status: 401, headers: { 'Cache-Control': 'no-store, private' } }
  );
}

async function attachFreshSessionCookie(
  req: NextRequest,
  res: NextResponse,
  subject: string
): Promise<NextResponse> {
  const freshToken = await createAdminSessionToken(subject);
  const isHttps =
    req.nextUrl.protocol === 'https:' ||
    req.headers.get('x-forwarded-proto') === 'https';

  res.cookies.set(ADMIN_SESSION_COOKIE, freshToken, getSessionCookieOptions(isHttps));
  return res;
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSessionToken(token);
  if (!session) return buildNoStoreUnauthorized();

  try {
    const abandonedCheckouts = await getActiveAbandonedCheckouts();
    return NextResponse.json(
      {
        success: true,
        abandonedCheckouts,
        syncedAt: new Date().toISOString(),
      },
      { headers: { 'Cache-Control': 'no-store, private' } }
    );
  } catch (e: unknown) {
    const message =
      e instanceof Error ? e.message : 'Failed to load abandoned checkouts';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500, headers: { 'Cache-Control': 'no-store, private' } }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSessionToken(token);
  if (!session) return buildNoStoreUnauthorized();

  try {
    const body = await req.json();
    const id = typeof body?.id === 'string' ? body.id.trim() : '';
    const contacted = body?.contacted;

    if (!id || typeof contacted !== 'boolean') {
      return NextResponse.json(
        { success: false, error: 'Invalid or missing id / contacted flag' },
        { status: 400, headers: { 'Cache-Control': 'no-store, private' } }
      );
    }

    const updated = await setAbandonedCheckoutContacted(id, contacted);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Abandoned checkout not found' },
        { status: 404, headers: { 'Cache-Control': 'no-store, private' } }
      );
    }

    const res = NextResponse.json(
      { success: true, abandonedCheckout: updated },
      { headers: { 'Cache-Control': 'no-store, private' } }
    );
    return attachFreshSessionCookie(req, res, session.sub);
  } catch (e: unknown) {
    const message =
      e instanceof Error ? e.message : 'Failed to update abandoned checkout';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500, headers: { 'Cache-Control': 'no-store, private' } }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSessionToken(token);
  if (!session) return buildNoStoreUnauthorized();

  try {
    let id = req.nextUrl.searchParams.get('id')?.trim() || '';
    if (!id) {
      const body = await req.json().catch(() => null);
      id = typeof body?.id === 'string' ? body.id.trim() : '';
    }

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Missing id parameter' },
        { status: 400, headers: { 'Cache-Control': 'no-store, private' } }
      );
    }

    const deleted = await deleteAbandonedCheckout(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Abandoned checkout not found' },
        { status: 404, headers: { 'Cache-Control': 'no-store, private' } }
      );
    }

    const res = NextResponse.json(
      { success: true },
      { headers: { 'Cache-Control': 'no-store, private' } }
    );
    return attachFreshSessionCookie(req, res, session.sub);
  } catch (e: unknown) {
    const message =
      e instanceof Error ? e.message : 'Failed to delete abandoned checkout';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500, headers: { 'Cache-Control': 'no-store, private' } }
    );
  }
}
