import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient, createServiceRoleClient } from '@/lib/supabase/server';
import { createOrderSchema } from '@/lib/validation/store';
import { allocateMicroPaiseAmount } from '@/lib/payments/upi';
import { logEvent } from '@/lib/logger';

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  const serviceClient = createServiceRoleClient();

  if (!supabase || !serviceClient) {
    return NextResponse.json(
      { error: 'Store database is not configured yet.' },
      { status: 503 },
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !user.email) {
    return NextResponse.json({ error: 'Please sign in to purchase.' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid order request.' },
      { status: 400 },
    );
  }

  const uniqueFormats = Array.from(new Set(parsed.data.formats));
  let baseAmount = 0;

  if (parsed.data.customRequestId) {
    const { data: customReq } = await serviceClient
      .from('custom_requests')
      .select('id, user_id, status, quoted_amount')
      .eq('id', parsed.data.customRequestId)
      .single();

    if (
      !customReq ||
      customReq.user_id !== user.id ||
      customReq.status !== 'payment_requested' ||
      !customReq.quoted_amount
    ) {
      return NextResponse.json(
        { error: 'Customisation payment request is not available.' },
        { status: 400 },
      );
    }
    baseAmount = Number(customReq.quoted_amount);
  } else {
    const { data: formatRows } = await serviceClient
      .from('product_formats')
      .select('format, price_inr')
      .eq('product_id', parsed.data.productId)
      .in('format', uniqueFormats);

    if (!formatRows || formatRows.length !== uniqueFormats.length) {
      return NextResponse.json(
        { error: 'One or more selected formats are unavailable for this product.' },
        { status: 404 },
      );
    }
    baseAmount = formatRows.reduce((sum, row) => sum + Number(row.price_inr), 0);
  }

  let appliedCode: string | null = null;
  if (parsed.data.offerCode && !parsed.data.customRequestId) {
    const { data: offer } = await serviceClient
      .from('offers')
      .select('code, discount_percent, active, expires_at')
      .eq('code', parsed.data.offerCode.toUpperCase())
      .eq('active', true)
      .single();

    if (offer && (!offer.expires_at || new Date(offer.expires_at) > new Date())) {
      appliedCode = offer.code;
      baseAmount = Math.max(
        0.5,
        Math.round(baseAmount * (1 - offer.discount_percent / 100) * 100) / 100,
      );
    } else {
      return NextResponse.json({ error: 'Offer code is invalid or expired.' }, { status: 400 });
    }
  }

  const { data: pendingRows } = await serviceClient
    .from('orders')
    .select('payable_amount')
    .eq('status', 'pending');

  const activeAmounts = (pendingRows ?? []).map((r) => Number(r.payable_amount));
  const payableAmount = allocateMicroPaiseAmount(baseAmount, activeAmounts);

  if (payableAmount === null) {
    return NextResponse.json(
      { error: 'Checkout queue is busy. Please try again in a moment.' },
      { status: 503 },
    );
  }

  const primaryFormat = uniqueFormats.length === 1 ? uniqueFormats[0] : 'MULTI';

  const { data: created, error } = await serviceClient
    .from('orders')
    .insert({
      user_id: user.id,
      customer_email: user.email,
      product_id: parsed.data.productId,
      format: primaryFormat,
      formats: uniqueFormats,
      custom_request_id: parsed.data.customRequestId ?? null,
      offer_code: appliedCode,
      base_amount: baseAmount,
      payable_amount: payableAmount,
      status: 'pending',
    })
    .select('id')
    .single();

  if (error || !created) {
    logEvent('error', 'order_create_failed', { code: error?.code });
    return NextResponse.json({ error: 'Could not create order.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true, orderId: created.id }, { status: 201 });
}
