'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingCart, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ProductWithFormats } from '@/lib/data/store';
import type { DesignFormat } from '@/types/database';

export function ProductPurchasePanel({ product }: { product: ProductWithFormats }) {
  const router = useRouter();
  const [selectedFormats, setSelectedFormats] = useState<DesignFormat[]>(
    product.formats[0] ? [product.formats[0].format] : [],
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

  function toggleFormat(format: DesignFormat) {
    setSelectedFormats((prev) =>
      prev.includes(format) ? prev.filter((f) => f !== format) : [...prev, format],
    );
  }

  const totalAmount = product.formats
    .filter((f) => selectedFormats.includes(f.format))
    .reduce((sum, f) => sum + f.price_inr, 0);

  async function handleBuyNow() {
    if (selectedFormats.length === 0) {
      setBuyError('Please select at least one file format.');
      return;
    }
    setBuyError(null);
    setBuyLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          formats: selectedFormats,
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
          requestedFormat: selectedFormats[0] ?? product.formats[0]?.format ?? 'PNG',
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
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium uppercase tracking-wider text-[#525A70]">
            Select File Formats (check one or more)
          </p>
          <span className="text-xs text-[#525A70]">{selectedFormats.length} selected</span>
        </div>

        <div className="divide-y divide-[#E5E7EB] rounded-xl border border-[#E5E7EB] bg-white">
          {product.formats.map((fmt) => {
            const checked = selectedFormats.includes(fmt.format);
            return (
              <label
                key={fmt.id}
                className={`flex min-h-12 cursor-pointer items-center justify-between px-4 py-2.5 transition-colors ${
                  checked ? 'bg-[#FAFAFA]' : 'hover:bg-[#FAFAFA]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleFormat(fmt.format)}
                    className="h-4 w-4 rounded border-[#D1D5DB] accent-[#101426]"
                  />
                  <span className="font-mono text-sm font-semibold text-[#101426]">
                    {fmt.format}
                  </span>
                  <span className="text-xs text-[#737B91]">{fmt.file_name}</span>
                </span>
                <span className="text-sm font-semibold text-[#101426]">₹{fmt.price_inr}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="offerCode" className="mb-1.5 block text-xs font-medium text-[#525A70]">
          Offer Code (Optional)
        </label>
        <input
          id="offerCode"
          type="text"
          value={offerCode}
          onChange={(e) => setOfferCode(e.target.value.toUpperCase())}
          placeholder="LAUNCH20"
          className="w-full min-h-11 rounded-lg border border-[#E5E7EB] px-3.5 text-sm uppercase"
        />
      </div>

      {buyError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          {buyError}
        </p>
      )}

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <Button
          type="button"
          variant="secondary"
          onClick={handleBuyNow}
          disabled={buyLoading || selectedFormats.length === 0}
          className="flex-1"
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          {buyLoading
            ? 'Creating Order...'
            : `Buy ${selectedFormats.length} ${selectedFormats.length === 1 ? 'File' : 'Files'} — ₹${totalAmount}`}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => setShowCustomise((prev) => !prev)}
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Customise
        </Button>
      </div>

      {showCustomise && (
        <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-5 space-y-4">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[#101426]">Request Customisation</h2>
            <p className="text-xs text-[#525A70]">
              Send your brand details and edits. Once accepted, you&apos;ll receive a payment
              request in My Orders.
            </p>
          </div>

          <form onSubmit={handleCustomRequest} className="space-y-3">
            <input
              type="text"
              required
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Brand / Business name *"
              aria-label="Brand or Business Name"
              className="w-full min-h-11 rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm"
            />
            <textarea
              required
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe colours, text, or size changes (min 15 chars) *"
              aria-label="Customisation details"
              className="w-full rounded-lg border border-[#E5E7EB] bg-white p-3 text-sm"
            />
            <input
              type="url"
              value={referenceUrl}
              onChange={(e) => setReferenceUrl(e.target.value)}
              placeholder="Reference URL (optional)"
              aria-label="Reference URL"
              className="w-full min-h-11 rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm"
            />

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
              {customLoading ? 'Sending...' : 'Send Request to Designer'}
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
