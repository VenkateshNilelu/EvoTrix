import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { createServiceRoleClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const serviceClient = createServiceRoleClient();
  if (!serviceClient) {
    return NextResponse.json({ error: 'Storage not configured' }, { status: 503 });
  }

  const formData = await request.formData();
  const file = formData.get('file');
  const bucket = formData.get('bucket');

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
  }

  if (bucket !== 'product-previews' && bucket !== 'design-files') {
    return NextResponse.json({ error: 'Invalid target bucket.' }, { status: 400 });
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const path = `${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error } = await serviceClient.storage.from(bucket).upload(path, buffer, {
    contentType: file.type || 'application/octet-stream',
    upsert: false,
  });

  if (error) {
    return NextResponse.json({ error: 'Upload failed.' }, { status: 500 });
  }

  const publicUrl =
    bucket === 'product-previews'
      ? serviceClient.storage.from(bucket).getPublicUrl(path).data.publicUrl
      : null;

  return NextResponse.json({ ok: true, path, fileName: safeName, publicUrl });
}
