import { redirect, notFound } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import {
  buildAppIntentLinks,
  buildUpiUri,
  generateUpiQrDataUrl,
} from '@/lib/payments/upi';
import { UpiPaywallClient } from '@/components/store/upi-paywall-client';

export const dynamic = 'force-dynamic';

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const supabase = await createServerSupabaseClient();
  if (!supabase) redirect('/login');

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/login?next=/checkout/${orderId}`);

  const { data: order } = await supabase
    .from('orders')
    .select('id, user_id, status, payable_amount, format')
    .eq('id', orderId)
    .single();

  if (!order || order.user_id !== user.id) {
    notFound();
  }

  const upiId = process.env.UPI_ID || 'evotrix@upi';
  const payeeName = process.env.UPI_PAYEE_NAME || 'EVOTRIX Design Studio';
  const amount = Number(order.payable_amount);
  const upiUri = buildUpiUri({
    upiId,
    payeeName,
    amount,
    orderRef: order.id.slice(0, 8).toUpperCase(),
  });
  const qrDataUrl = await generateUpiQrDataUrl(upiUri);
  const intentLinks = buildAppIntentLinks(upiUri);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-6">
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-bold text-[#101426] sm:text-3xl">Complete UPI Payment</h1>
        <p className="text-sm text-[#525A70]">
          Order {order.id.slice(0, 8).toUpperCase()} &bull; Format: {order.format}
        </p>
      </div>

      <UpiPaywallClient
        orderId={order.id}
        initialStatus={order.status}
        payableAmount={amount}
        upiId={upiId}
        qrDataUrl={qrDataUrl}
        intentLinks={intentLinks}
      />
    </div>
  );
}
