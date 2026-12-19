import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { buttonLinkClass } from '@/components/ui/button';
import { SAMPLE_PORTFOLIO, type ServiceItem } from '@/lib/data/site';

export function ServiceDetailView({ service }: { service: ServiceItem }) {
  const sample = SAMPLE_PORTFOLIO.find((p) => p.slug === service.sampleSlug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 space-y-12">
      <div className="max-w-3xl space-y-4">
        <Badge variant="violet">EVOTRIX Service</Badge>
        <h1 className="text-3xl font-bold text-[#101426] sm:text-5xl">{service.title}</h1>
        <p className="text-lg leading-relaxed text-[#525A70]">{service.summary}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/get-a-quote" className={buttonLinkClass('primary')}>
            Request a Quotation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/services" className={buttonLinkClass('outline')}>
            All Services
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <h2 className="text-lg font-bold text-[#101426]">Business Problems Solved</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#525A70]">
            {service.problemsSolved.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6855F5]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-[#101426]">Key Capabilities</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#525A70]">
            {service.capabilities.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7C86]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-[#101426]">Development Approach</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#525A70]">
            {service.approach.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#101426]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {sample && (
        <Card className="bg-[#F7F8FC]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <Badge variant="sample">Sample Case Study</Badge>
              <h2 className="text-xl font-bold text-[#101426]">{sample.title}</h2>
              <p className="text-sm text-[#525A70]">{sample.summary}</p>
            </div>
            <Link
              href={`/portfolio/${sample.slug}`}
              className={buttonLinkClass('secondary', 'shrink-0')}
            >
              View Case Study
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
}
