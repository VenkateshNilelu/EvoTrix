import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { CtaBand } from '@/components/sections/cta-band';
import { SAMPLE_PORTFOLIO } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Clearly labelled sample case studies and technical blueprints by EVOTRIX.',
};

export default function PortfolioPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 space-y-10">
        <div className="max-w-3xl space-y-4">
          <Badge variant="sample">Sample Case Studies</Badge>
          <h1 className="text-3xl font-bold text-[#101426] sm:text-5xl">Selected Work</h1>
          <p className="text-base leading-relaxed text-[#525A70] sm:text-lg">
            Every entry below is clearly labelled as a sample demonstration project until client
            approvals and live launches are added.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SAMPLE_PORTFOLIO.map((project) => (
            <Card key={project.slug} className="flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="sample">Sample</Badge>
                  <Badge variant="neutral">{project.category}</Badge>
                </div>
                <h2 className="text-xl font-bold text-[#101426]">{project.title}</h2>
                <p className="text-sm leading-relaxed text-[#525A70]">{project.summary}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#F7F8FC] px-2 py-0.5 font-mono text-xs text-[#525A70]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href={`/portfolio/${project.slug}`}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#6855F5] hover:text-[#5642E6]"
              >
                View case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
