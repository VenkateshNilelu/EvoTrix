import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { customRequestSchema } from '@/lib/validation/store';

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Store database is not configured yet.' },
      { status: 503 },
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !user.email) {
    return NextResponse.json(
      { error: 'Please sign in to submit a customisation request.' },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = customRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation failed.' },
      { status: 400 },
    );
  }

  const { error } = await supabase.from('custom_requests').insert({
    user_id: user.id,
    customer_email: user.email,
    product_id: parsed.data.productId,
    requested_format: parsed.data.requestedFormat,
    brand_name: parsed.data.brandName,
    notes: parsed.data.notes,
    reference_url: parsed.data.referenceUrl || null,
    status: 'pending_review',
  });

  if (error) {
    return NextResponse.json({ error: 'Could not submit customisation request.' }, { status: 500 });
  }

  return NextResponse.json(
    {
      ok: true,
      message:
        'Customisation request sent! Check "My Orders & Requests" for the designer’s quote and payment link.',
    },
    { status: 201 },
  );
}
