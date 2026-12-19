'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './brand-logo';

const NAV_LINKS = [
  { href: '/shop', label: 'Catalog' },
  { href: '/orders', label: 'My Orders' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <BrandLogo theme="dark" />

        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  active ? 'font-semibold text-[#101426]' : 'text-[#525A70] hover:text-[#101426]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/login"
            className="inline-flex min-h-10 items-center rounded-lg border border-[#E5E7EB] px-4 text-sm font-medium text-[#101426] hover:bg-[#FAFAFA]"
          >
            Sign In
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#101426] md:hidden cursor-pointer"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E5E7EB] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#101426] hover:bg-[#FAFAFA]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#101426] hover:bg-[#FAFAFA]"
            >
              Sign In
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
