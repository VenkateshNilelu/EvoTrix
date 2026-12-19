'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './brand-logo';
import { buttonLinkClass } from '@/components/ui/button';

const NAV_LINKS = [
  { href: '/shop', label: 'All Designs' },
  { href: '/shop?category=Logos', label: 'Logos' },
  { href: '/shop?category=Flexes+%26+Banners', label: 'Flexes' },
  { href: '/shop?category=3D+Designs', label: '3D Designs' },
  { href: '/orders', label: 'My Orders' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E6F0] bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <BrandLogo theme="dark" />

        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active ? 'text-[#6855F5]' : 'text-[#525A70] hover:text-[#101426]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className={buttonLinkClass('outline')}>
            Sign In
          </Link>
          <Link href="/shop" className={buttonLinkClass('primary')}>
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Browse Store
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2E6F0] text-[#101426] md:hidden cursor-pointer"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E2E6F0] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#101426] hover:bg-[#F7F8FC]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className={buttonLinkClass('outline', 'mt-2 w-full')}
            >
              Sign In
            </Link>
            <Link
              href="/shop"
              onClick={() => setOpen(false)}
              className={buttonLinkClass('primary', 'mt-2 w-full')}
            >
              Browse Store
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
