import Link from 'next/link';
import { getStoreCatalog } from '@/lib/data/store';
import { PRODUCT_CATEGORIES } from '@/lib/validation/store';
import { buttonLinkClass } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

export default async function StoreHomePage() {
  const { products, offers } = await getStoreCatalog();

  return (
    <div className="bg-white">
      {/* Minimalist Editorial Header */}
      <section className="border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-2xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#737B91]">
              EVOTRIX &mdash; Digital Design Studio
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#101426] sm:text-5xl">
              Original logos, flexes, and 3D assets.
            </h1>
            <p className="text-base leading-relaxed text-[#525A70]">
              Purchase individual source files in PNG, JPG, CDR, AI, EPS, SVG, or ZIP—or request
              custom modifications directly from the designer.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/shop" className={buttonLinkClass('secondary')}>
                Browse Catalog
              </Link>
              <Link href="/orders" className={buttonLinkClass('outline')}>
                My Orders
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Active Offers (single subtle line if active) */}
      {offers.length > 0 && (
        <section className="border-b border-[#E5E7EB] bg-[#FAFAFA]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3 text-xs text-[#101426] sm:px-6">
            <span className="font-mono uppercase text-[#737B91]">Offers</span>
            {offers.map((offer) => (
              <span key={offer.id} className="font-medium">
                {offer.title} &mdash; <code className="font-mono font-bold">{offer.code}</code> (
                {offer.discount_percent}% off)
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Category Bar */}
      <section className="border-b border-[#E5E7EB]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-6 px-4 py-4 text-sm sm:px-6">
          <Link href="/shop" className="font-medium text-[#101426] hover:underline">
            All
          </Link>
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/shop?category=${encodeURIComponent(cat)}`}
              className="text-[#525A70] hover:text-[#101426] transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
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
      </section>
    </div>
  );
}
