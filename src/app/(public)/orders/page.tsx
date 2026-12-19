import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Download, Lock } from 'lucide-react';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { buttonLinkClass } from '@/components/ui/button';
import { PayCustomRequestButton } from '@/components/store/pay-custom-request-button';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'My Orders & Downloads',
  description: 'View your purchased digital design files and customisation requests.',
};

export default async function OrdersPage() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-4">
        <h1 className="text-3xl font-bold text-[#101426]">My Orders &amp; Downloads</h1>
        <Card>
          <p className="text-sm text-[#525A70]">
            Connect Supabase in <code>.env.local</code> to enable customer login and order history.
          </p>
        </Card>
      </div>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?next=/orders');
  }

  const [{ data: orders }, { data: requests }] = await Promise.all([
    supabase
      .from('orders')
      .select('id, product_id, format, formats, payable_amount, status, custom_request_id, created_at, products(title, slug)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('custom_requests')
      .select('id, product_id, requested_format, brand_name, notes, status, quoted_amount, deliverable_path, created_at, products(title, slug)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false }),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#101426]">My Orders &amp; Downloads</h1>
          <p className="text-sm text-[#525A70]">Signed in as {user.email}</p>
        </div>
        <Link href="/shop" className={buttonLinkClass('outline')}>
          Browse More Designs
        </Link>
      </div>

      {/* Purchased Files */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#101426]">Purchased Files</h2>
        {!orders || orders.length === 0 ? (
          <Card>
            <p className="text-sm text-[#525A70]">
              You haven&apos;t purchased any designs yet.{' '}
              <Link href="/shop" className="text-[#6855F5] underline">
                Visit the shop
              </Link>
              .
            </p>
          </Card>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => {
              const prod = order.products as unknown as { title?: string; slug?: string } | null;
              return (
                <Card
                  key={order.id}
                  className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={order.status === 'paid' ? 'cyan' : 'sample'}>
                        {order.status.toUpperCase()}
                      </Badge>
                      <span className="font-mono text-xs text-[#525A70]">{order.format}</span>
                      {order.custom_request_id && <Badge variant="violet">Customised</Badge>}
                    </div>
                    <p className="font-bold text-[#101426]">{prod?.title || 'Design File'}</p>
                    <p className="text-xs text-[#525A70]">
                      Amount: ₹{Number(order.payable_amount).toFixed(2)} &bull; Order{' '}
                      {order.id.slice(0, 8).toUpperCase()}
                    </p>
                  </div>

                  {order.status === 'paid' ? (
                    <div className="flex flex-wrap gap-2">
                      {(Array.isArray(order.formats) && order.formats.length > 0
                        ? order.formats
                        : [order.format]
                      ).map((fmt: string) => (
                        <a
                          key={fmt}
                          href={`/api/orders/${order.id}/download?format=${encodeURIComponent(fmt)}`}
                          className={buttonLinkClass('primary')}
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                          Download {fmt}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <Link
                      href={`/checkout/${order.id}`}
                      className={buttonLinkClass('outline')}
                    >
                      <Lock className="h-4 w-4" aria-hidden="true" />
                      Complete Payment
                    </Link>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Customisation Requests */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#101426]">Customisation Requests</h2>
        {!requests || requests.length === 0 ? (
          <Card>
            <p className="text-sm text-[#525A70]">No customisation requests submitted yet.</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {requests.map((req) => {
              const prod = req.products as unknown as { title?: string } | null;
              return (
                <Card
                  key={req.id}
                  className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="violet">{req.status.replace('_', ' ').toUpperCase()}</Badge>
                      <span className="font-mono text-xs text-[#525A70]">
                        {req.requested_format}
                      </span>
                    </div>
                    <p className="font-bold text-[#101426]">
                      {prod?.title || 'Design'} &mdash; {req.brand_name}
                    </p>
                    <p className="text-xs text-[#525A70]">{req.notes}</p>
                  </div>

                  {req.status === 'payment_requested' && req.quoted_amount && (
                    <PayCustomRequestButton
                      customRequestId={req.id}
                      productId={req.product_id}
                      format={req.requested_format}
                      amount={Number(req.quoted_amount)}
                    />
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
