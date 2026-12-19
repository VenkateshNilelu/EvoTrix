'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import {
  addProductFormatAction,
  approveOrderPaymentAction,
  attachCustomDeliverableAction,
  createOfferAction,
  createProductAction,
  deleteProductAction,
  quoteCustomRequestAction,
  toggleOfferAction,
} from '@/app/admin/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DESIGN_FORMATS, PRODUCT_CATEGORIES } from '@/lib/validation/store';
import type {
  CustomRequestRow,
  OfferRow,
  OrderRow,
  ProductFormatRow,
  ProductRow,
} from '@/types/database';

type Tab = 'products' | 'offers' | 'orders' | 'custom';

interface Props {
  adminEmail: string;
  products: ProductRow[];
  formats: ProductFormatRow[];
  offers: OfferRow[];
  orders: OrderRow[];
  customRequests: CustomRequestRow[];
}

async function uploadToBucket(file: File, bucket: 'product-previews' | 'design-files') {
  const fd = new FormData();
  fd.append('file', file);
  fd.append('bucket', bucket);
  const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
  const json = (await res.json()) as {
    ok?: boolean;
    path?: string;
    fileName?: string;
    publicUrl?: string;
    error?: string;
  };
  if (!res.ok || !json.path) throw new Error(json.error || 'Upload failed');
  return json;
}

export function AdminDashboardClient({
  adminEmail,
  products,
  formats,
  offers,
  orders,
  customRequests,
}: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('products');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSignOut() {
    const supabase = createBrowserSupabaseClient();
    await supabase?.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F7F8FC]">
      <header className="border-b border-[#E2E6F0] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-xl font-bold text-[#101426]">EVOTRIX Designer Admin</h1>
            <p className="text-xs text-[#525A70]">Signed in as {adminEmail}</p>
          </div>
          <Button variant="outline" onClick={handleSignOut}>
            Sign Out
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <p className="text-xs text-[#525A70]">Products</p>
            <p className="mt-1 text-2xl font-bold text-[#101426]">{products.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-[#525A70]">Active Offers</p>
            <p className="mt-1 text-2xl font-bold text-[#101426]">
              {offers.filter((o) => o.active).length}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-[#525A70]">Orders / Transactions</p>
            <p className="mt-1 text-2xl font-bold text-[#101426]">{orders.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-[#525A70]">Custom Requests</p>
            <p className="mt-1 text-2xl font-bold text-[#101426]">{customRequests.length}</p>
          </Card>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ['products', 'Products & Files'],
              ['offers', 'Offers'],
              ['orders', 'Transactions'],
              ['custom', 'Custom Requests'],
            ] as const
          ).map(([id, label]) => (
            <Button
              key={id}
              variant={tab === id ? 'primary' : 'outline'}
              onClick={() => setTab(id)}
            >
              {label}
            </Button>
          ))}
        </div>

        {feedback && (
          <p role="status" className="rounded-lg border border-[#E2E6F0] bg-white px-4 py-2 text-sm">
            {feedback}
          </p>
        )}

        {tab === 'products' && (
          <div className="space-y-6">
            <Card className="space-y-4">
              <h2 className="text-lg font-bold text-[#101426]">1. Add New Design Product</h2>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setBusy(true);
                  setFeedback(null);
                  try {
                    const fd = new FormData(e.currentTarget);
                    const previewFile = fd.get('preview') as File | null;
                    let previewUrl = '/brand/evotrix-icon.svg';
                    if (previewFile && previewFile.size > 0) {
                      const up = await uploadToBucket(previewFile, 'product-previews');
                      if (up.publicUrl) previewUrl = up.publicUrl;
                    }
                    const res = await createProductAction({
                      title: String(fd.get('title') || ''),
                      slug: String(fd.get('slug') || ''),
                      category: String(fd.get('category') || 'Logos'),
                      description: String(fd.get('description') || ''),
                      previewUrl,
                    });
                    setFeedback(res.ok ? 'Product created! Now upload format files below.' : res.error || 'Failed');
                    if (res.ok) e.currentTarget.reset();
                  } catch (err) {
                    setFeedback(err instanceof Error ? err.message : 'Upload error');
                  } finally {
                    setBusy(false);
                  }
                }}
                className="grid gap-3 sm:grid-cols-2"
              >
                <input name="title" placeholder="Product Title (e.g. Royal Crest Logo)" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <input name="slug" placeholder="url-slug (e.g. royal-crest-logo)" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <select name="category" className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm">
                  {PRODUCT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <input name="preview" type="file" accept="image/*" className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 py-2 text-sm" />
                <textarea name="description" placeholder="Product description..." required className="sm:col-span-2 rounded-lg border border-[#E2E6F0] p-3 text-sm" />
                <Button type="submit" disabled={busy} className="w-fit">
                  {busy ? 'Uploading...' : 'Create Product'}
                </Button>
              </form>
            </Card>

            <div className="space-y-4">
              {products.map((product) => {
                const productFormats = formats.filter((f) => f.product_id === product.id);
                return (
                  <Card key={product.id} className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-[#101426]">{product.title}</h3>
                        <p className="text-xs text-[#525A70]">
                          {product.category} &bull; /{product.slug}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        onClick={async () => {
                          const res = await deleteProductAction(product.id);
                          setFeedback(res.ok ? 'Product deleted.' : res.error || 'Failed');
                        }}
                      >
                        Delete Product
                      </Button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {productFormats.map((fmt) => (
                        <Badge key={fmt.id} variant="violet">
                          {fmt.format}: ₹{fmt.price_inr} ({fmt.file_name})
                        </Badge>
                      ))}
                    </div>

                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setBusy(true);
                        setFeedback(null);
                        try {
                          const fd = new FormData(e.currentTarget);
                          const file = fd.get('designFile') as File | null;
                          if (!file || file.size === 0) throw new Error('Select a design file');
                          const up = await uploadToBucket(file, 'design-files');
                          const res = await addProductFormatAction({
                            productId: product.id,
                            format: String(fd.get('format') || 'PNG'),
                            priceInr: Number(fd.get('priceInr') || 199),
                            storagePath: up.path!,
                            fileName: up.fileName!,
                          });
                          setFeedback(res.ok ? 'Format file uploaded & priced!' : res.error || 'Failed');
                          if (res.ok) e.currentTarget.reset();
                        } catch (err) {
                          setFeedback(err instanceof Error ? err.message : 'Upload error');
                        } finally {
                          setBusy(false);
                        }
                      }}
                      className="flex flex-wrap items-center gap-2 border-t border-[#E2E6F0] pt-3"
                    >
                      <select name="format" className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm">
                        {DESIGN_FORMATS.map((fmt) => (
                          <option key={fmt} value={fmt}>{fmt}</option>
                        ))}
                      </select>
                      <input name="priceInr" type="number" min={0.1} step="0.1" placeholder="Price ₹" required className="w-28 min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                      <input name="designFile" type="file" required className="flex-1 min-h-11 rounded-lg border border-[#E2E6F0] px-3 py-2 text-sm" />
                      <Button type="submit" variant="secondary" disabled={busy}>
                        Upload Format File
                      </Button>
                    </form>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'offers' && (
          <div className="space-y-4">
            <Card>
              <form
                action={async (fd) => {
                  const res = await createOfferAction({
                    code: String(fd.get('code') || ''),
                    title: String(fd.get('title') || ''),
                    discountPercent: Number(fd.get('discountPercent') || 10),
                    active: true,
                  });
                  setFeedback(res.ok ? 'Offer created.' : res.error || 'Failed');
                }}
                className="flex flex-wrap gap-3"
              >
                <input name="code" placeholder="CODE (e.g. LAUNCH20)" required className="min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm uppercase" />
                <input name="title" placeholder="Offer title" required className="flex-1 min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <input name="discountPercent" type="number" min={1} max={90} placeholder="% Off" required className="w-28 min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                <Button type="submit">Add Offer</Button>
              </form>
            </Card>
            {offers.map((offer) => (
              <Card key={offer.id} className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-[#101426]">
                    {offer.code} &mdash; {offer.discount_percent}% OFF
                  </p>
                  <p className="text-xs text-[#525A70]">{offer.title}</p>
                </div>
                <Button
                  variant="outline"
                  onClick={async () => {
                    const res = await toggleOfferAction(offer.id, !offer.active);
                    setFeedback(res.ok ? 'Offer updated.' : res.error || 'Failed');
                  }}
                >
                  {offer.active ? 'Disable' : 'Enable'}
                </Button>
              </Card>
            ))}
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-3">
            {orders.length === 0 && <Card>No transactions yet.</Card>}
            {orders.map((order) => (
              <Card key={order.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={order.status === 'paid' ? 'cyan' : 'sample'}>
                      {order.status.toUpperCase()}
                    </Badge>
                    <span className="font-mono text-xs">{order.format}</span>
                    {order.utr && <Badge variant="neutral">UTR: {order.utr}</Badge>}
                  </div>
                  <p className="font-bold text-[#101426]">
                    {order.customer_email} &bull; ₹{Number(order.payable_amount).toFixed(2)}
                  </p>
                </div>
                {order.status === 'pending' && (
                  <div className="flex gap-2">
                    <Button
                      onClick={async () => {
                        const res = await approveOrderPaymentAction(order.id, 'paid');
                        setFeedback(res.ok ? 'Payment approved & file unlocked!' : res.error || 'Failed');
                      }}
                    >
                      Approve Payment
                    </Button>
                    <Button
                      variant="outline"
                      onClick={async () => {
                        const res = await approveOrderPaymentAction(order.id, 'failed');
                        setFeedback(res.ok ? 'Marked failed.' : res.error || 'Failed');
                      }}
                    >
                      Reject
                    </Button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}

        {tab === 'custom' && (
          <div className="space-y-4">
            {customRequests.length === 0 && <Card>No customisation requests yet.</Card>}
            {customRequests.map((req) => (
              <Card key={req.id} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-[#101426]">
                      {req.brand_name} ({req.customer_email})
                    </p>
                    <p className="text-xs text-[#525A70]">
                      Format: {req.requested_format} &bull; Quoted:{' '}
                      {req.quoted_amount ? `₹${req.quoted_amount}` : 'Not quoted yet'}
                    </p>
                  </div>
                  <Badge variant="violet">{req.status.toUpperCase()}</Badge>
                </div>
                <p className="text-sm text-[#525A70]">{req.notes}</p>

                {req.status === 'pending_review' && (
                  <form
                    action={async (fd) => {
                      const res = await quoteCustomRequestAction({
                        requestId: req.id,
                        quotedAmount: Number(fd.get('quotedAmount') || 0),
                        action: 'accept',
                      });
                      setFeedback(res.ok ? 'Payment request sent to customer!' : res.error || 'Failed');
                    }}
                    className="flex flex-wrap gap-2"
                  >
                    <input name="quotedAmount" type="number" min={10} placeholder="Custom Fee ₹" required className="w-36 min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm" />
                    <Button type="submit">Accept &amp; Send Payment Request</Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={async () => {
                        const res = await quoteCustomRequestAction({
                          requestId: req.id,
                          quotedAmount: 100,
                          action: 'reject',
                        });
                        setFeedback(res.ok ? 'Request rejected.' : res.error || 'Failed');
                      }}
                    >
                      Reject
                    </Button>
                  </form>
                )}

                {req.status === 'paid' && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        const fd = new FormData(e.currentTarget);
                        const file = fd.get('deliverable') as File | null;
                        if (!file || file.size === 0) throw new Error('Select final file');
                        const up = await uploadToBucket(file, 'design-files');
                        const res = await attachCustomDeliverableAction(
                          req.id,
                          up.path!,
                          up.fileName!,
                        );
                        setFeedback(res.ok ? 'Customised file delivered to customer!' : res.error || 'Failed');
                      } catch (err) {
                        setFeedback(err instanceof Error ? err.message : 'Upload error');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="flex flex-wrap items-center gap-2 border-t border-[#E2E6F0] pt-3"
                  >
                    <input name="deliverable" type="file" required className="flex-1 min-h-11 rounded-lg border border-[#E2E6F0] px-3 py-2 text-sm" />
                    <Button type="submit" disabled={busy}>
                      Upload Customised File
                    </Button>
                  </form>
                )}
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
