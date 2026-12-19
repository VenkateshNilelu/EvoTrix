import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient, createServiceRoleClient } from '@/lib/supabase/server';
import { submitUtrSchema } from '@/lib/validation/store';

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  const serviceClient = createServiceRoleClient();
  if (!supabase || !serviceClient) {
    return NextResponse.json({ error: 'Not configured' }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = submitUtrSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid UTR.' },
      { status: 400 },
    );
  }

  const { data: order } = await serviceClient
    .from('orders')
    .select('id, user_id, status')
    .eq('id', parsed.data.orderId)
    .single();

  if (!order || order.user_id !== user.id) {
    return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
  }

  if (order.status !== 'pending') {
    return NextResponse.json({ error: 'Order is no longer pending.' }, { status: 400 });
  }

  const { error } = await serviceClient
    .from('orders')
    .update({ utr: parsed.data.utr })
    .eq('id', order.id);

  if (error) {
    return NextResponse.json({ error: 'Failed to save UTR.' }, { status: 500 });
  }

  return NextResponse.json({
    ok: true,
    message: 'UTR submitted. Your download will unlock as soon as payment is verified.',
  });
}
