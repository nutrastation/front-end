import { NextRequest, NextResponse } from 'next/server';
import { subscriberSchema } from '@/lib/validators';
import { createClient } from '@/lib/supabase/client';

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
    const supabase = createClient();

    if (supabase) {
      await supabase.from('subscribers').insert({ email }).select();
    }

    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed to NutraStation updates!',
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Failed to subscribe' },
      { status: 500 }
    );
  }
}
