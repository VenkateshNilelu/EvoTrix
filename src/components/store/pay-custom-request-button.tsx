'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import type { DesignFormat } from '@/types/database';

export function PayCustomRequestButton({
  customRequestId,
  productId,
  format,
  amount,
}: {
  customRequestId: string;
  productId: string;
  format: DesignFormat;
  amount: number;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handlePay() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, formats: [format], customRequestId }),
      });
      const json = (await res.json()) as { orderId?: string; error?: string };
      if (!res.ok || !json.orderId) {
        setError(json.error || 'Could not start payment.');
        return;
      }
      router.push(`/checkout/${json.orderId}`);
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-1">
      <Button type="button" onClick={handlePay} disabled={loading}>
        {loading ? 'Preparing...' : `Pay ₹${amount} Now`}
      </Button>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
