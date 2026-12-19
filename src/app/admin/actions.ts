'use server';

import { revalidatePath } from 'next/cache';
import { getAdminSession } from '@/lib/auth';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import {
  enquiryStatusSchema,
  faqMutationSchema,
  portfolioMutationSchema,
  siteSettingMutationSchema,
  testimonialMutationSchema,
} from '@/lib/validation/admin';

async function requireAdminClient() {
  const session = await getAdminSession();
  if (!session) {
    throw new Error('Unauthorized');
  }
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase not configured');
  }
  return supabase;
}

export async function updateEnquiryStatusAction(input: unknown) {
  const parsed = enquiryStatusSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid input' };

  try {
    const supabase = await requireAdminClient();
    const { error } = await supabase
      .from('enquiries')
      .update({ status: parsed.data.status, admin_notes: parsed.data.adminNotes ?? null })
      .eq('id', parsed.data.id);
    if (error) return { ok: false, error: 'Failed to update enquiry.' };
    revalidatePath('/admin');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Unauthorized' };
  }
}

export async function createPortfolioAction(input: unknown) {
  const parsed = portfolioMutationSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid input' };

  try {
    const supabase = await requireAdminClient();
    const { error } = await supabase.from('portfolio_projects').insert({
      slug: parsed.data.slug,
      title: parsed.data.title,
      category: parsed.data.category,
      summary: parsed.data.summary,
      challenge: parsed.data.challenge,
      solution: parsed.data.solution,
      stack: parsed.data.stack,
      is_sample: parsed.data.isSample,
      published: parsed.data.published,
    });
    if (error) return { ok: false, error: 'Failed to create project.' };
    revalidatePath('/admin');
    revalidatePath('/portfolio');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Unauthorized' };
  }
}

export async function deleteRowAction(
  table: 'portfolio_projects' | 'faqs' | 'testimonials',
  id: string,
) {
  try {
    const supabase = await requireAdminClient();
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) return { ok: false, error: 'Failed to delete record.' };
    revalidatePath('/admin');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Unauthorized' };
  }
}

export async function createFaqAction(input: unknown) {
  const parsed = faqMutationSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid input' };

  try {
    const supabase = await requireAdminClient();
    const { error } = await supabase.from('faqs').insert({
      question: parsed.data.question,
      answer: parsed.data.answer,
      sort_order: parsed.data.sortOrder,
      published: parsed.data.published,
    });
    if (error) return { ok: false, error: 'Failed to create FAQ.' };
    revalidatePath('/admin');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Unauthorized' };
  }
}

export async function createTestimonialAction(input: unknown) {
  const parsed = testimonialMutationSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid input' };

  try {
    const supabase = await requireAdminClient();
    const { error } = await supabase.from('testimonials').insert({
      author_name: parsed.data.authorName,
      author_role: parsed.data.authorRole,
      quote: parsed.data.quote,
      is_sample: parsed.data.isSample,
      published: parsed.data.published,
    });
    if (error) return { ok: false, error: 'Failed to create testimonial.' };
    revalidatePath('/admin');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Unauthorized' };
  }
}

export async function upsertSettingAction(input: unknown) {
  const parsed = siteSettingMutationSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid input' };

  try {
    const supabase = await requireAdminClient();
    const { error } = await supabase.from('site_settings').upsert({
      key: parsed.data.key,
      value: parsed.data.value,
      is_public: parsed.data.isPublic,
    });
    if (error) return { ok: false, error: 'Failed to save setting.' };
    revalidatePath('/admin');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Unauthorized' };
  }
}
