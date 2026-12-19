import Link from 'next/link';
import { BrandLogo } from './brand-logo';
import { CORE_SERVICES, SITE_CONFIG } from '@/lib/data/site';

export function SiteFooter() {
  return (
    <footer className="bg-[#101426] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo theme="light" />
            <p className="text-sm leading-relaxed text-[#B6BDD1]">
              {SITE_CONFIG.tagline} Digital solutions, design, and software development agency.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#20C8D8]">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD0DF]">
              {CORE_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={service.route} className="hover:text-white transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#20C8D8]">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD0DF]">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About EVOTRIX
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-white transition-colors">
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="/get-a-quote" className="hover:text-white transition-colors">
                  Get a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#20C8D8]">
              Contact &amp; Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD0DF]">
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>{SITE_CONFIG.location}</li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#9AA3BC] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} EVOTRIX. All rights reserved.</p>
          <p>evotrix.co &mdash; Design. Develop. Evolve.</p>
        </div>
      </div>
    </footer>
  );
}
