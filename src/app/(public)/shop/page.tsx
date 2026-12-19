import type { Metadata } from 'next';
import Link from 'next/link';
import { getStoreCatalog } from '@/lib/data/store';
import { DESIGN_FORMATS, PRODUCT_CATEGORIES } from '@/lib/validation/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Catalog',
  description: 'Browse logos, flexes, and 3D designs in PNG, JPG, CDR, AI, EPS, SVG, and ZIP formats.',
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
      <div className="space-y-1.5 border-b border-[#E5E7EB] pb-6">
        <h1 className="text-2xl font-bold text-[#101426] sm:text-4xl">Design Catalog</h1>
        <p className="text-sm text-[#525A70]">
          Select a design to pick one or multiple file formats (PNG, JPG, CDR, AI, EPS, SVG, ZIP).
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <Link
            href="/shop"
            className={!category ? 'font-semibold text-[#101426] underline' : 'text-[#525A70]'}
          >
            All
          </Link>
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/shop?category=${encodeURIComponent(cat)}${format ? `&format=${format}` : ''}`}
              className={
                category === cat
                  ? 'font-semibold text-[#101426] underline'
                  : 'text-[#525A70] hover:text-[#101426]'
              }
            >
              {cat}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {DESIGN_FORMATS.map((fmt) => (
            <Link
              key={fmt}
              href={`/shop?${category ? `category=${encodeURIComponent(category)}&` : ''}format=${fmt}`}
              className={`rounded border px-2 py-0.5 font-mono text-xs ${
                format === fmt
                  ? 'border-[#101426] bg-[#101426] text-white'
                  : 'border-[#E5E7EB] text-[#525A70] hover:border-[#101426]'
              }`}
            >
              {fmt}
            </Link>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-sm text-[#525A70]">
          No designs matched your filter.{' '}
          <Link href="/shop" className="text-[#101426] underline">
            Reset filters
          </Link>
          .
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const minPrice = product.formats.length
              ? Math.min(...product.formats.map((f) => f.price_inr))
              : 0;
            return (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group block space-y-3"
              >
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-6 transition-colors group-hover:border-[#101426]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.preview_urls[0] || '/brand/evotrix-icon.svg'}
                    alt={product.title}
                    className="h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-[#101426] group-hover:underline">
                      {product.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#737B91]">
                      {product.category} &middot; {product.formats.map((f) => f.format).join(', ')}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-[#101426]">₹{minPrice}+</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
