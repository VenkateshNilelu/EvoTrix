import type { Metadata } from 'next';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { CtaBand } from '@/components/sections/cta-band';
import { buttonLinkClass } from '@/components/ui/button';
import { WHY_EVOTRIX } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'About EVOTRIX — digital solutions, design, and software development agency.',
};

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 space-y-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6855F5]">
            About EVOTRIX
          </p>
          <h1 className="text-3xl font-bold text-[#101426] sm:text-5xl">
            Design. Develop. Evolve.
          </h1>
          <p className="text-base leading-relaxed text-[#525A70] sm:text-lg">
            EVOTRIX is a digital solutions, design, and software development studio focused on
            building dependable web products, e-commerce platforms, and business automations.
          </p>
          <p className="text-base leading-relaxed text-[#525A70]">
            We prioritize clean architecture, honest communication, mobile-first accessibility, and
            verifiable engineering over hype or bloated templates.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/services" className={buttonLinkClass('primary')}>
              Explore Services
            </Link>
            <Link href="/process" className={buttonLinkClass('outline')}>
              See Our Process
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {WHY_EVOTRIX.map((pillar) => (
            <Card key={pillar.title} className="space-y-2">
              <h2 className="text-lg font-bold text-[#101426]">{pillar.title}</h2>
              <p className="text-sm leading-relaxed text-[#525A70]">{pillar.description}</p>
            </Card>
          ))}
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
