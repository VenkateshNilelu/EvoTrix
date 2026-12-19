import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { buttonLinkClass } from '@/components/ui/button';
import { getStoreCatalog } from '@/lib/data/store';
import { DESIGN_FORMATS, PRODUCT_CATEGORIES } from '@/lib/validation/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Shop Designs',
  description: 'Browse logos, flexes, and 3D designs in PNG, JPG, CDR, AI, EPS, and SVG formats.',
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; format?: string }>;
}) {
  const { category, format } = await searchParams;
  const { products } = await getStoreCatalog();

  const filtered = products.filter((p) => {
    if (category && p.category !== category) return false;
    if (format && !p.formats.some((f) => f.format === format)) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-[#101426] sm:text-5xl">Design Store</h1>
        <p className="text-sm sm:text-base text-[#525A70]">
          Select a product, pick your file format, and download after payment verification.
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-3 rounded-2xl border border-[#E2E6F0] bg-[#F7F8FC] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#525A70]">Category:</span>
          <Link
            href="/shop"
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              !category ? 'bg-[#101426] text-white' : 'bg-white text-[#101426] border border-[#E2E6F0]'
            }`}
          >
            All
          </Link>
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/shop?category=${encodeURIComponent(cat)}${format ? `&format=${format}` : ''}`}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                category === cat
                  ? 'bg-[#6855F5] text-white'
                  : 'bg-white text-[#101426] border border-[#E2E6F0]'
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#525A70]">Format:</span>
          {DESIGN_FORMATS.map((fmt) => (
            <Link
              key={fmt}
              href={`/shop?${category ? `category=${encodeURIComponent(category)}&` : ''}format=${fmt}`}
              className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold ${
                format === fmt
                  ? 'bg-[#101426] text-white'
                  : 'bg-white text-[#101426] border border-[#E2E6F0]'
              }`}
            >
              {fmt}
            </Link>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <p className="text-sm text-[#525A70]">
            No designs matched your filter.{' '}
            <Link href="/shop" className="text-[#6855F5] underline">
              Reset filters
            </Link>
            .
          </p>
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const minPrice = product.formats.length
              ? Math.min(...product.formats.map((f) => f.price_inr))
              : 0;
            return (
              <Card key={product.id} className="flex flex-col justify-between gap-4 p-5">
                <div className="space-y-3">
                  <div className="flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-[#F7F8FC] border border-[#E2E6F0]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.preview_urls[0] || '/brand/evotrix-icon.svg'}
                      alt={product.title}
                      className="h-28 w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="neutral">{product.category}</Badge>
                    {product.is_sample && <Badge variant="sample">Sample</Badge>}
                  </div>
                  <h2 className="text-lg font-bold text-[#101426]">{product.title}</h2>
                  <p className="line-clamp-2 text-sm text-[#525A70]">{product.description}</p>
                </div>

                <div className="flex items-center justify-between border-t border-[#E2E6F0] pt-4">
                  <p className="text-lg font-bold text-[#101426]">From ₹{minPrice}</p>
                  <Link href={`/products/${product.slug}`} className={buttonLinkClass('primary')}>
                    Buy / Customise
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
