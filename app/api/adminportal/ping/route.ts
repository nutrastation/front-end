import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getSessionCookieOptions,
  verifyAdminSessionToken,
} from '@/lib/admin-auth';

export async function POST(req: NextRequest) {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSessionToken(token);

  if (!session) {
    const res = NextResponse.json(
      { success: false, error: 'Session expired' },
      { status: 401, headers: { 'Cache-Control': 'no-store, private' } }
    );
    res.cookies.set(ADMIN_SESSION_COOKIE, '', {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });
    return res;
  }

  const freshToken = await createAdminSessionToken(session.sub);
  const isHttps =
    req.nextUrl.protocol === 'https:' ||
    req.headers.get('x-forwarded-proto') === 'https';

  const res = NextResponse.json(
    { success: true },
    { headers: { 'Cache-Control': 'no-store, private' } }
  );

  res.cookies.set(
    ADMIN_SESSION_COOKIE,
    freshToken,
    getSessionCookieOptions(isHttps)
  );

  return res;
}
