import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createAdminSessionToken,
  verifyAdminCredentials,
} from '@/lib/admin-auth';

interface RateLimitEntry {
  failures: number;
  blockedUntil: number;
  lastAttempt: number;
}

const attemptMap = new Map<string, RateLimitEntry>();
const MAX_FAILURES = 5;
const BLOCK_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const now = Date.now();
  const entry = attemptMap.get(ip);

  if (entry && entry.blockedUntil > now) {
    const minutesLeft = Math.ceil((entry.blockedUntil - now) / 60000);
    return NextResponse.json(
      {
        success: false,
        error: `Too many failed sign-in attempts. Please try again in ${minutesLeft} minute(s).`,
      },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const adminId = typeof body?.adminId === 'string' ? body.adminId : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!adminId.trim() || !password) {
      return NextResponse.json(
        { success: false, error: 'Please enter both Admin ID and Password.' },
        { status: 400 }
      );
    }

    const valid = await verifyAdminCredentials(adminId, password);

    if (!valid) {
      const prevFailures =
        entry && now - entry.lastAttempt < BLOCK_WINDOW_MS ? entry.failures : 0;
      const nextFailures = prevFailures + 1;

      attemptMap.set(ip, {
        failures: nextFailures,
        lastAttempt: now,
        blockedUntil: nextFailures >= MAX_FAILURES ? now + BLOCK_WINDOW_MS : 0,
      });

      // Short constant slowdown against automated guessing
      await new Promise((r) => setTimeout(r, 350));

      return NextResponse.json(
        {
          success: false,
          error: 'Invalid Admin ID or Password.',
        },
        { status: 401 }
      );
    }

    // Clear failed attempts on success
    attemptMap.delete(ip);

    const token = await createAdminSessionToken(adminId.trim());
    const response = NextResponse.json(
      { success: true },
      {
        headers: {
          'Cache-Control': 'no-store, private',
        },
      }
    );

    const isHttps =
      req.nextUrl.protocol === 'https:' ||
      req.headers.get('x-forwarded-proto') === 'https';

    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production' && isHttps,
      path: '/',
      maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
