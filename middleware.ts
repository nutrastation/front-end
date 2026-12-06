import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from '@/lib/admin-auth';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSessionToken(token);

  // 1. Login route: redirect to /adminportal if already authenticated
  if (pathname === '/adminportal/login') {
    if (session) {
      return NextResponse.redirect(new URL('/adminportal', req.url));
    }
    const res = NextResponse.next();
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    res.headers.set('Cache-Control', 'no-store, private');
    return res;
  }

  // 2. Protected Admin API: /api/orders/status
  if (pathname.startsWith('/api/orders/status')) {
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    return NextResponse.next();
  }

  // 3. Protected Admin Portal & legacy /admin routes
  if (!session) {
    const loginUrl = new URL('/adminportal/login', req.url);
    if (
      pathname.startsWith('/adminportal/') &&
      pathname !== '/adminportal/login'
    ) {
      loginUrl.searchParams.set('next', pathname);
    }
    return NextResponse.redirect(loginUrl);
  }

  // Legacy /admin routes redirect directly into the secured /adminportal
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return NextResponse.redirect(new URL('/adminportal', req.url));
  }

  const res = NextResponse.next();
  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  res.headers.set('Cache-Control', 'no-store, private');
  return res;
}

export const config = {
  matcher: ['/adminportal', '/adminportal/:path*', '/admin', '/admin/:path*', '/api/orders/status'],
};
