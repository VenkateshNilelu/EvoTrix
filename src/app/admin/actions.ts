'use server';

import { revalidatePath } from 'next/cache';
import { getAdminSession } from '@/lib/auth';
import { createServiceRoleClient } from '@/lib/supabase/server';
import {
  adminOfferSchema,
  adminQuoteCustomRequestSchema,
  DESIGN_FORMATS,
  PRODUCT_CATEGORIES,
} from '@/lib/validation/store';
import { z } from 'zod';

async function requireAdminService() {
  const session = await getAdminSession();
  if (!session) throw new Error('Unauthorized');
  const client = createServiceRoleClient();
  if (!client) throw new Error('Supabase not configured');
  return client;
}

const createProductSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/),
  category: z.enum(PRODUCT_CATEGORIES),
  description: z.string().trim().min(10).max(2000),
  previewUrl: z.string().trim().min(1),
});

export async function createProductAction(input: unknown) {
  const parsed = createProductSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid input' };

  try {
    const db = await requireAdminService();
    const { error } = await db.from('products').insert({
      title: parsed.data.title,
      slug: parsed.data.slug,
      category: parsed.data.category,
      description: parsed.data.description,
      preview_urls: [parsed.data.previewUrl],
      is_sample: false,
      published: true,
    });
    if (error) return { ok: false, error: error.message };
    revalidatePath('/admin');
    revalidatePath('/shop');
    revalidatePath('/');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed' };
  }
}

const addFormatSchema = z.object({
  productId: z.string().uuid(),
  format: z.enum(DESIGN_FORMATS),
  priceInr: z.coerce.number().min(0.1).max(500000),
  storagePath: z.string().min(1),
  fileName: z.string().min(1),
});

export async function addProductFormatAction(input: unknown) {
  const parsed = addFormatSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid format' };

  try {
    const db = await requireAdminService();
    const { error } = await db.from('product_formats').upsert(
      {
        product_id: parsed.data.productId,
        format: parsed.data.format,
        price_inr: parsed.data.priceInr,
        storage_path: parsed.data.storagePath,
        file_name: parsed.data.fileName,
      },
      { onConflict: 'product_id,format' },
    );
    if (error) return { ok: false, error: error.message };
    revalidatePath('/admin');
    revalidatePath('/shop');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed' };
  }
}

export async function deleteProductAction(id: string) {
  try {
    const db = await requireAdminService();
    const { error } = await db.from('products').delete().eq('id', id);
    if (error) return { ok: false, error: error.message };
    revalidatePath('/admin');
    revalidatePath('/shop');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed' };
  }
}

export async function createOfferAction(input: unknown) {
  const parsed = adminOfferSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid offer' };

  try {
    const db = await requireAdminService();
    const { error } = await db.from('offers').insert({
      code: parsed.data.code,
      title: parsed.data.title,
      discount_percent: parsed.data.discountPercent,
      active: parsed.data.active,
    });
    if (error) return { ok: false, error: error.message };
    revalidatePath('/admin');
    revalidatePath('/');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed' };
  }
}

export async function toggleOfferAction(id: string, active: boolean) {
  try {
    const db = await requireAdminService();
    const { error } = await db.from('offers').update({ active }).eq('id', id);
    if (error) return { ok: false, error: error.message };
    revalidatePath('/admin');
    revalidatePath('/');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed' };
  }
}

export async function approveOrderPaymentAction(orderId: string, newStatus: 'paid' | 'failed') {
  try {
    const db = await requireAdminService();
    const { data: order, error } = await db
      .from('orders')
      .update({
        status: newStatus,
        paid_at: newStatus === 'paid' ? new Date().toISOString() : null,
      })
      .eq('id', orderId)
      .select('custom_request_id')
      .single();

    if (error) return { ok: false, error: error.message };

    if (newStatus === 'paid' && order?.custom_request_id) {
      await db
        .from('custom_requests')
        .update({ status: 'paid' })
        .eq('id', order.custom_request_id);
    }

    revalidatePath('/admin');
    revalidatePath('/orders');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed' };
  }
}

export async function quoteCustomRequestAction(input: unknown) {
  const parsed = adminQuoteCustomRequestSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid quote' };

  try {
    const db = await requireAdminService();
    const { error } = await db
      .from('custom_requests')
      .update({
        status: parsed.data.action === 'accept' ? 'payment_requested' : 'rejected',
        quoted_amount: parsed.data.action === 'accept' ? parsed.data.quotedAmount : null,
      })
      .eq('id', parsed.data.requestId);

    if (error) return { ok: false, error: error.message };
    revalidatePath('/admin');
    revalidatePath('/orders');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed' };
  }
}

export async function attachCustomDeliverableAction(
  requestId: string,
  deliverablePath: string,
  deliverableName: string,
) {
  try {
    const db = await requireAdminService();
    const { error } = await db
      .from('custom_requests')
      .update({
        deliverable_path: deliverablePath,
        deliverable_name: deliverableName,
        status: 'completed',
      })
      .eq('id', requestId);

    if (error) return { ok: false, error: error.message };
    revalidatePath('/admin');
    revalidatePath('/orders');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed' };
  }
}
