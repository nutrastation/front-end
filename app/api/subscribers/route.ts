import { NextRequest, NextResponse } from 'next/server';
import { subscriberSchema } from '@/lib/validators';
import { createAdminClient } from '@/lib/supabase/admin';
import { recordFormSubmission } from '@/lib/submissions-store';

function resolveSourcePath(req: NextRequest, clientPath?: unknown): string {
  if (typeof clientPath === 'string' && clientPath.startsWith('/')) {
    return clientPath;
  }
  const referer = req.headers.get('referer');
  if (referer) {
    try {
      return new URL(referer).pathname || '/';
    } catch {
      return '/';
    }
  }
  return '/';
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = subscriberSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    const { email } = result.data;
    const normalizedEmail = email.trim().toLowerCase();
    const sourcePath = resolveSourcePath(req, body?.sourcePath);
    const supabase = createAdminClient();

    if (supabase) {
      const { error: subscriberError } = await supabase
        .from('subscribers')
        .upsert(
          { email: normalizedEmail },
          { onConflict: 'email', ignoreDuplicates: true }
        );

      if (subscriberError) {
        console.error('Supabase subscriber upsert error:', subscriberError);
      }
    }

    await recordFormSubmission({
      formType: 'newsletter',
      sourcePath,
      email: normalizedEmail,
      subject: '20% Off Newsletter Signup',
      payload: {
        email: normalizedEmail,
        sourcePath,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed to NutraStation updates!',
    });
  } catch (err) {
    console.error('API /api/subscribers error:', err);
    return NextResponse.json(
      { success: false, message: 'Failed to subscribe' },
      { status: 500 }
    );
  }
}
