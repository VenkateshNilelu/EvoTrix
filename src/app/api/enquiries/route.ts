import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { enquirySchema } from '@/lib/validation/enquiry';
import { checkRateLimit } from '@/lib/rate-limit';
import { logEvent } from '@/lib/logger';

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';

  if (!checkRateLimit(`enquiry:${clientIp}`, 5, 15 * 60 * 1000)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a few minutes and try again.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Validation failed.' },
      { status: 400 },
    );
  }

  // Silently accept & discard honeypot spam without writing to DB
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true, message: 'Thank you for your enquiry.' });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    logEvent('warn', 'enquiry_persistence_unconfigured');
    return NextResponse.json(
      {
        error:
          'Enquiry database is not yet connected. Please email hello@evotrix.co directly until Supabase is configured.',
      },
      { status: 503 },
    );
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { error } = await supabase.from('enquiries').insert({
    full_name: parsed.data.fullName,
    email: parsed.data.email,
    phone: parsed.data.phone || null,
    company: parsed.data.company,
    project_type: parsed.data.projectType,
    budget_range: parsed.data.budgetRange,
    description: parsed.data.description,
    preferred_contact: parsed.data.preferredContact,
    reference_url: parsed.data.referenceUrl || null,
    status: 'new',
  });

  if (error) {
    logEvent('error', 'enquiry_insert_failed', { code: error.code });
    return NextResponse.json(
      { error: 'Unable to save enquiry right now. Please try again later.' },
      { status: 500 },
    );
  }

  logEvent('info', 'enquiry_created', { projectType: parsed.data.projectType });
  return NextResponse.json(
    { ok: true, message: 'Thank you! Your project enquiry has been received.' },
    { status: 201 },
  );
}
