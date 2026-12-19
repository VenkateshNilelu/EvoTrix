import Link from 'next/link';
import { BrandLogo } from './brand-logo';

export function SiteFooter() {
  return (
    <footer className="bg-[#101426] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo theme="light" />
            <p className="text-sm leading-relaxed text-[#B6BDD1]">
              Digital design marketplace for ready-to-download Logos, Flexes, and 3D Designs in
              PNG, JPG, CDR, AI, EPS, and SVG formats.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#20C8D8]">
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD0DF]">
              <li>
                <Link href="/shop?category=Logos" className="hover:text-white">
                  Logos
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Flexes+%26+Banners" className="hover:text-white">
                  Flexes &amp; Banners
                </Link>
              </li>
              <li>
                <Link href="/shop?category=3D+Designs" className="hover:text-white">
                  3D Designs
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white">
                  All Formats (PNG, CDR, AI, EPS, SVG)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#20C8D8]">
              Customer Account
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD0DF]">
              <li>
                <Link href="/orders" className="hover:text-white">
                  Order History &amp; Downloads
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white">
                  Customer Sign In
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-white">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-white">
                  Designer Admin
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#20C8D8]">
              Support &amp; Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD0DF]">
              <li>
                <a href="mailto:hello@evotrix.co" className="hover:text-white">
                  hello@evotrix.co
                </a>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#9AA3BC] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} EVOTRIX. All rights reserved.</p>
          <p>evotrix.co &mdash; Digital Design Marketplace</p>
        </div>
      </div>
    </footer>
  );
}
