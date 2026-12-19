'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Wand2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { ProductWithFormats } from '@/lib/data/store';
import type { DesignFormat } from '@/types/database';

export function ProductPurchasePanel({ product }: { product: ProductWithFormats }) {
  const router = useRouter();
  const [selectedFormat, setSelectedFormat] = useState<DesignFormat>(
    product.formats[0]?.format ?? 'PNG',
  );
  const [offerCode, setOfferCode] = useState('');
  const [buyLoading, setBuyLoading] = useState(false);
  const [buyError, setBuyError] = useState<string | null>(null);

  const [showCustomise, setShowCustomise] = useState(false);
  const [brandName, setBrandName] = useState('');
  const [notes, setNotes] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [customStatus, setCustomStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [customLoading, setCustomLoading] = useState(false);

  const activeFormat = product.formats.find((f) => f.format === selectedFormat);

  async function handleBuyNow() {
    setBuyError(null);
    setBuyLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          format: selectedFormat,
          offerCode: offerCode.trim() || undefined,
        }),
      });
      const json = (await res.json()) as { orderId?: string; error?: string };

      if (res.status === 401) {
        router.push(`/login?next=${encodeURIComponent(`/products/${product.slug}`)}`);
        return;
      }

      if (!res.ok || !json.orderId) {
        setBuyError(json.error || 'Could not start checkout.');
        return;
      }

      router.push(`/checkout/${json.orderId}`);
    } catch {
      setBuyError('Network error starting checkout.');
    } finally {
      setBuyLoading(false);
    }
  }

  async function handleCustomRequest(e: React.FormEvent) {
    e.preventDefault();
    setCustomStatus(null);
    setCustomLoading(true);
    try {
      const res = await fetch('/api/custom-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          requestedFormat: selectedFormat,
          brandName,
          notes,
          referenceUrl: referenceUrl.trim() || undefined,
        }),
      });
      const json = (await res.json()) as { message?: string; error?: string };

      if (res.status === 401) {
        router.push(`/login?next=${encodeURIComponent(`/products/${product.slug}`)}`);
        return;
      }

      if (!res.ok) {
        setCustomStatus({ ok: false, msg: json.error || 'Could not submit request.' });
        return;
      }

      setCustomStatus({ ok: true, msg: json.message || 'Customisation request submitted!' });
      setBrandName('');
      setNotes('');
      setReferenceUrl('');
    } catch {
      setCustomStatus({ ok: false, msg: 'Network error submitting request.' });
    } finally {
      setCustomLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#525A70]">
          1. Select File Format
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {product.formats.map((fmt) => {
            const active = fmt.format === selectedFormat;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() => setSelectedFormat(fmt.format)}
                className={`min-h-14 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#6855F5] bg-[#6855F5]/5 ring-1 ring-[#6855F5]'
                    : 'border-[#E2E6F0] bg-white hover:border-[#6855F5]/50'
                }`}
              >
                <span className="block font-mono text-xs font-bold text-[#101426]">
                  {fmt.format}
                </span>
                <span className="text-sm font-semibold text-[#6855F5]">₹{fmt.price_inr}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="offerCode" className="mb-1.5 block text-xs font-semibold text-[#525A70]">
          Offer / Coupon Code (Optional)
        </label>
        <input
          id="offerCode"
          type="text"
          value={offerCode}
          onChange={(e) => setOfferCode(e.target.value.toUpperCase())}
          placeholder="e.g. LAUNCH20"
          className="w-full min-h-11 rounded-lg border border-[#E2E6F0] px-3.5 text-sm uppercase"
        />
      </div>

      {buyError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          {buyError}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          type="button"
          onClick={handleBuyNow}
          disabled={buyLoading || !activeFormat}
          className="flex-1"
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          {buyLoading
            ? 'Creating Order...'
            : `Buy ${selectedFormat} — ₹${activeFormat?.price_inr ?? 0}`}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => setShowCustomise((prev) => !prev)}
        >
          <Wand2 className="h-4 w-4" aria-hidden="true" />
          Customise Design
        </Button>
      </div>

      {showCustomise && (
        <Card className="bg-[#F7F8FC] space-y-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-[#101426]">Request Customisation</h2>
            <p className="text-xs text-[#525A70]">
              Want your brand name, colours, or dimensions edited? Send your brief to the designer.
              Once accepted, you&apos;ll receive a payment link in My Orders.
            </p>
          </div>

          <form onSubmit={handleCustomRequest} className="space-y-3">
            <div>
              <label htmlFor="brandName" className="mb-1 block text-xs font-medium text-[#101426]">
                Brand / Business Name *
              </label>
              <input
                id="brandName"
                type="text"
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Name to put on the design"
                className="w-full min-h-11 rounded-lg border border-[#E2E6F0] bg-white px-3 text-sm"
              />
            </div>

            <div>
              <label htmlFor="customNotes" className="mb-1 block text-xs font-medium text-[#101426]">
                Customisation Details (Colours, Size, Text) *
              </label>
              <textarea
                id="customNotes"
                required
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe exact changes needed..."
                className="w-full rounded-lg border border-[#E2E6F0] bg-white p-3 text-sm"
              />
            </div>

            <div>
              <label htmlFor="refUrl" className="mb-1 block text-xs font-medium text-[#101426]">
                Reference Image / Link (Optional)
              </label>
              <input
                id="refUrl"
                type="url"
                value={referenceUrl}
                onChange={(e) => setReferenceUrl(e.target.value)}
                placeholder="https://..."
                className="w-full min-h-11 rounded-lg border border-[#E2E6F0] bg-white px-3 text-sm"
              />
            </div>

            {customStatus && (
              <p
                role="status"
                className={`rounded-lg px-3 py-2 text-xs ${
                  customStatus.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'
                }`}
              >
                {customStatus.msg}
              </p>
            )}

            <Button type="submit" variant="secondary" disabled={customLoading}>
              {customLoading ? 'Sending...' : `Send Customise Request (${selectedFormat})`}
            </Button>
          </form>
        </Card>
      )}
    </div>
  );
}
