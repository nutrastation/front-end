import { NextRequest, NextResponse } from 'next/server';
import { isOrdersDatabaseConnected } from '@/lib/orders-store';
import {
  getAllFormSubmissions,
  updateSubmissionStatus,
  type SubmissionStatus,
} from '@/lib/submissions-store';
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getSessionCookieOptions,
  verifyAdminSessionToken,
} from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

const VALID_SUBMISSION_STATUSES = new Set<SubmissionStatus>([
  'new',
  'reviewed',
  'archived',
]);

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
    const submissions = await getAllFormSubmissions();
    const databaseConnected = isOrdersDatabaseConnected();
    return NextResponse.json(
      {
        success: true,
        submissions,
        databaseConnected,
        syncedAt: new Date().toISOString(),
      },
      { headers: { 'Cache-Control': 'no-store, private' } }
    );
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Failed to load form submissions';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500, headers: { 'Cache-Control': 'no-store, private' } }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    const session = await verifyAdminSessionToken(token);

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id, status } = await req.json();
    if (!id || !status || !VALID_SUBMISSION_STATUSES.has(status)) {
      return NextResponse.json(
        { success: false, error: 'Invalid or missing parameters' },
        { status: 400 }
      );
    }

    const updated = await updateSubmissionStatus(id, status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Submission not found' },
        { status: 404 }
      );
    }

    const freshToken = await createAdminSessionToken(session.sub);
    const isHttps =
      req.nextUrl.protocol === 'https:' ||
      req.headers.get('x-forwarded-proto') === 'https';

    const res = NextResponse.json({ success: true, submission: updated });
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
