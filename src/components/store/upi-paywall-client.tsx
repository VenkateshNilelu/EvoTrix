'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Copy, Download, RefreshCw } from 'lucide-react';
import { Button, buttonLinkClass } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Props {
  orderId: string;
  initialStatus: string;
  payableAmount: number;
  upiId: string;
  qrDataUrl: string;
  intentLinks: {
    universal: string;
    gpay: string;
    phonepe: string;
    paytm: string;
  };
}

export function UpiPaywallClient({
  orderId,
  initialStatus,
  payableAmount,
  upiId,
  qrDataUrl,
  intentLinks,
}: Props) {
  const [status, setStatus] = useState(initialStatus);
  const [utr, setUtr] = useState('');
  const [utrMsg, setUtrMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (status === 'paid') return;

    const timer = setInterval(async () => {
      try {
        const res = await fetch(`/api/payments/status/${orderId}`);
        if (res.ok) {
          const data = (await res.json()) as { status: string };
          if (data.status) setStatus(data.status);
        }
      } catch {
        // Ignore transient poll errors
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [orderId, status]);

  async function handleCopyUpi() {
    await navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleSubmitUtr(e: React.FormEvent) {
    e.preventDefault();
    setUtrMsg(null);
    const res = await fetch('/api/payments/submit-utr', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, utr }),
    });
    const json = (await res.json()) as { message?: string; error?: string };
    setUtrMsg(res.ok ? json.message || 'UTR saved.' : json.error || 'Failed to save UTR.');
  }

  if (status === 'paid') {
    return (
      <Card className="mx-auto max-w-lg text-center space-y-5">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#101426]">Payment Verified!</h2>
          <p className="text-sm text-[#525A70]">
            Your file is unlocked and saved permanently in your Order History.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a href={`/api/orders/${orderId}/download`} className={buttonLinkClass('primary')}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Design File
          </a>
          <Link href="/orders" className={buttonLinkClass('outline')}>
            Go to My Orders
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-lg space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase text-[#525A70]">Exact Payable Amount</p>
          <p className="text-3xl font-bold text-[#101426]">₹{payableAmount.toFixed(2)}</p>
        </div>
        <Badge variant="violet" className="gap-1">
          <RefreshCw className="h-3 w-3 animate-spin" aria-hidden="true" />
          Awaiting UPI
        </Badge>
      </div>

      <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">
        Pay the <strong>exact amount (₹{payableAmount.toFixed(2)})</strong> so our anti-collision
        engine matches your order accurately.
      </p>

      <div className="flex flex-col items-center gap-3 rounded-xl border border-[#E2E6F0] bg-[#F7F8FC] p-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qrDataUrl} alt="UPI Payment QR Code" className="h-56 w-56 rounded-lg bg-white p-2" />
        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono font-semibold text-[#101426]">{upiId}</span>
          <button
            type="button"
            onClick={handleCopyUpi}
            className="inline-flex min-h-9 items-center gap-1 rounded-md border border-[#E2E6F0] bg-white px-2.5 text-xs font-medium cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* 1-Tap Mobile UPI App Intents */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <a href={intentLinks.gpay} className={buttonLinkClass('outline', 'text-xs px-2')}>
          GPay
        </a>
        <a href={intentLinks.phonepe} className={buttonLinkClass('outline', 'text-xs px-2')}>
          PhonePe
        </a>
        <a href={intentLinks.paytm} className={buttonLinkClass('outline', 'text-xs px-2')}>
          Paytm
        </a>
        <a href={intentLinks.universal} className={buttonLinkClass('secondary', 'text-xs px-2')}>
          Any UPI App
        </a>
      </div>

      <form onSubmit={handleSubmitUtr} className="space-y-3 border-t border-[#E2E6F0] pt-5">
        <label htmlFor="utr" className="block text-xs font-semibold text-[#101426]">
          Already paid? Enter 12-digit UPI UTR / Reference ID
        </label>
        <div className="flex gap-2">
          <input
            id="utr"
            type="text"
            required
            value={utr}
            onChange={(e) => setUtr(e.target.value)}
            placeholder="e.g. 435112345678"
            className="flex-1 min-h-11 rounded-lg border border-[#E2E6F0] px-3 text-sm"
          />
          <Button type="submit">Submit UTR</Button>
        </div>
        {utrMsg && <p className="text-xs text-[#525A70]">{utrMsg}</p>}
      </form>
    </Card>
  );
}
