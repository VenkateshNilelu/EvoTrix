import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ProductPurchasePanel } from '@/components/store/product-purchase-panel';
import { getStoreProductBySlug } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getStoreProductBySlug(slug);
  if (!product) return { title: 'Design Not Found' };
  return { title: product.title, description: product.description };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getStoreProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
      <Link
        href="/shop"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#525A70] hover:text-[#101426]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Shop
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <Card className="flex aspect-square items-center justify-center bg-[#F7F8FC] p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.preview_urls[0] || '/brand/evotrix-icon.svg'}
              alt={product.title}
              className="max-h-72 w-auto object-contain"
            />
          </Card>

          <div className="flex items-start gap-2.5 rounded-xl border border-[#E2E6F0] bg-[#F7F8FC] p-4 text-xs text-[#525A70]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7C86]" aria-hidden="true" />
            <p>
              Protected Digital Delivery: Source files are stored privately and unlocked in your
              Order History only after verified UPI payment.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge variant="violet">{product.category}</Badge>
              {product.is_sample && <Badge variant="sample">Sample Showcase</Badge>}
            </div>
            <h1 className="text-3xl font-bold text-[#101426] sm:text-4xl">{product.title}</h1>
            <p className="text-sm leading-relaxed text-[#525A70] sm:text-base">
              {product.description}
            </p>
          </div>

          <ProductPurchasePanel product={product} />
        </div>
      </div>
    </div>
  );
}
