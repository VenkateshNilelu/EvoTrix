import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { CtaBand } from '@/components/sections/cta-band';
import { ALL_EIGHT_SERVICES, CORE_SERVICES } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Website development, e-commerce, custom web apps, UI/UX design, branding, digital solutions, and workflow automation.',
};

export default function ServicesPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 space-y-10">
        <div className="max-w-3xl space-y-4">
          <Badge variant="violet">8 Core Capabilities</Badge>
          <h1 className="text-3xl font-bold text-[#101426] sm:text-5xl">
            Services engineered for real business outcomes
          </h1>
          <p className="text-base leading-relaxed text-[#525A70] sm:text-lg">
            From brand identity and UI/UX systems to full-stack Next.js applications and workflow
            automation.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ALL_EIGHT_SERVICES.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="rounded-xl border border-[#E2E6F0] bg-[#F7F8FC] p-4 hover:border-[#6855F5] transition-colors"
            >
              <span className="text-xs font-semibold text-[#6855F5]">{item.tag}</span>
              <p className="mt-1 text-sm font-bold text-[#101426]">{item.title}</p>
            </Link>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICES.map((service) => (
            <Card key={service.slug} className="flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <h2 className="text-xl font-bold text-[#101426]">{service.title}</h2>
                <p className="text-sm leading-relaxed text-[#525A70]">{service.summary}</p>
              </div>
              <Link
                href={service.route}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#6855F5] hover:text-[#5642E6]"
              >
                View details <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
