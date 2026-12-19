import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient, createServiceRoleClient } from '@/lib/supabase/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orderId: string }> },
) {
  const { orderId } = await params;
  const requestedFormat = request.nextUrl.searchParams.get('format');
  const supabase = await createServerSupabaseClient();
  const serviceClient = createServiceRoleClient();

  if (!supabase || !serviceClient) {
    return NextResponse.json({ error: 'Not configured' }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  // Strictly verify ownership AND paid status server-side (no bypass possible)
  const { data: order } = await serviceClient
    .from('orders')
    .select('id, user_id, product_id, format, formats, custom_request_id, status')
    .eq('id', orderId)
    .single();

  if (!order || order.user_id !== user.id) {
    return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
  }

  if (order.status !== 'paid') {
    return NextResponse.json(
      { error: 'Payment not verified yet. Download is locked until payment completes.' },
      { status: 403 },
    );
  }

  let storagePath: string | null = null;
  let fileName = `evotrix-${order.format.toLowerCase()}`;

  if (order.custom_request_id) {
    const { data: reqRow } = await serviceClient
      .from('custom_requests')
      .select('deliverable_path, deliverable_name')
      .eq('id', order.custom_request_id)
      .single();

    if (!reqRow || !reqRow.deliverable_path) {
      return NextResponse.json(
        { error: 'Customised file is still being prepared by the designer.' },
        { status: 409 },
      );
    }
    storagePath = reqRow.deliverable_path;
    fileName = reqRow.deliverable_name || fileName;
  } else {
    const purchasedFormats: string[] =
      Array.isArray(order.formats) && order.formats.length > 0 ? order.formats : [order.format];

    const targetFormat = requestedFormat || purchasedFormats[0];
    if (!purchasedFormats.includes(targetFormat)) {
      return NextResponse.json(
        { error: 'Format was not included in this paid order.' },
        { status: 403 },
      );
    }

    const { data: formatRow } = await serviceClient
      .from('product_formats')
      .select('storage_path, file_name')
      .eq('product_id', order.product_id)
      .eq('format', targetFormat)
      .single();

    if (!formatRow) {
      return NextResponse.json({ error: 'Design file record not found.' }, { status: 404 });
    }
    storagePath = formatRow.storage_path;
    fileName = formatRow.file_name;
  }

  if (!storagePath) {
    return NextResponse.json({ error: 'Design file path missing.' }, { status: 404 });
  }

  const { data: signed, error: signError } = await serviceClient.storage
    .from('design-files')
    .createSignedUrl(storagePath, 60, { download: fileName });

  if (signError || !signed?.signedUrl) {
    return NextResponse.json({ error: 'Could not generate secure download link.' }, { status: 500 });
  }

  return NextResponse.redirect(signed.signedUrl);
}
