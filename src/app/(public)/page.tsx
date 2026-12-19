import Link from 'next/link';
import { ArrowRight, CheckCircle2, Lock, Sparkles, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { buttonLinkClass } from '@/components/ui/button';
import { getStoreCatalog } from '@/lib/data/store';
import { PRODUCT_CATEGORIES } from '@/lib/validation/store';

export const dynamic = 'force-dynamic';

export default async function StoreHomePage() {
  const { products, offers } = await getStoreCatalog();

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#101426] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl space-y-6">
            <Badge variant="cyan" className="bg-[#20C8D8]/15 text-[#20C8D8] border-[#20C8D8]/30">
              EVOTRIX Digital Design Store
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Logos, Flexes &amp; 3D Designs — Ready in Your Format.
            </h1>
            <p className="text-base leading-relaxed text-[#CBD0DF] sm:text-xl">
              Pick any design, choose your exact file format (PNG, JPG, CDR, AI, EPS, SVG), pay via
              instant UPI, and download securely from your Order History—or request custom edits
              directly from the designer.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/shop" className={buttonLinkClass('primary')}>
                Explore All Designs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/orders"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                My Orders &amp; Downloads
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Active Offers */}
      {offers.length > 0 && (
        <section className="border-b border-[#E2E6F0] bg-[#6855F5]/5">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3.5 text-sm sm:px-6">
            <Tag className="h-4 w-4 text-[#6855F5]" aria-hidden="true" />
            <span className="font-semibold text-[#101426]">Active Offers:</span>
            {offers.map((offer) => (
              <Badge key={offer.id} variant="violet">
                {offer.title} &bull; Use code {offer.code} ({offer.discount_percent}% OFF)
              </Badge>
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="border-b border-[#E2E6F0] bg-[#F7F8FC]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-5 sm:px-6">
          <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-[#525A70]">
            Categories:
          </span>
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/shop?category=${encodeURIComponent(cat)}`}
              className="rounded-full border border-[#E2E6F0] bg-white px-4 py-1.5 text-xs font-semibold text-[#101426] hover:border-[#6855F5] transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Designs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6855F5]">
              Catalog
            </p>
            <h2 className="text-2xl font-bold text-[#101426] sm:text-4xl">Featured Designs</h2>
          </div>
          <Link href="/shop" className={buttonLinkClass('outline')}>
            View Full Shop
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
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
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="neutral">{product.category}</Badge>
                    {product.is_sample && <Badge variant="sample">Sample</Badge>}
                  </div>
                  <h3 className="text-lg font-bold text-[#101426]">{product.title}</h3>
                  <p className="line-clamp-2 text-sm text-[#525A70]">{product.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {product.formats.map((f) => (
                      <span
                        key={f.id}
                        className="rounded-md bg-[#F7F8FC] px-2 py-0.5 font-mono text-xs font-medium text-[#101426]"
                      >
                        {f.format}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#E2E6F0] pt-4">
                  <div>
                    <span className="text-xs text-[#525A70]">Starting at</span>
                    <p className="text-lg font-bold text-[#101426]">₹{minPrice}</p>
                  </div>
                  <Link href={`/products/${product.slug}`} className={buttonLinkClass('primary')}>
                    Select Format
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How Purchase & Customisation Works */}
      <section className="bg-[#F7F8FC] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-[#101426] sm:text-3xl">
            How EVOTRIX Digital Delivery Works
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <Card className="space-y-2">
              <CheckCircle2 className="h-6 w-6 text-[#6855F5]" aria-hidden="true" />
              <h3 className="font-bold text-[#101426]">1. Pick Format &amp; Pay via UPI</h3>
              <p className="text-sm text-[#525A70]">
                Choose PNG, JPG, CDR, AI, EPS, or SVG, apply any offer code, and pay securely with
                0%-fee automated UPI checkout.
              </p>
            </Card>
            <Card className="space-y-2">
              <Lock className="h-6 w-6 text-[#0E7C86]" aria-hidden="true" />
              <h3 className="font-bold text-[#101426]">2. Instant Verified Unlock</h3>
              <p className="text-sm text-[#525A70]">
                Files stay locked in private storage until payment is verified—then unlock directly
                in your Order History with no bypass possible.
              </p>
            </Card>
            <Card className="space-y-2">
              <Sparkles className="h-6 w-6 text-[#6855F5]" aria-hidden="true" />
              <h3 className="font-bold text-[#101426]">3. Need Custom Edits?</h3>
              <p className="text-sm text-[#525A70]">
                Submit a Customise Request on any product. Once the designer accepts and sends a
                payment link, pay and download your tailored file.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
