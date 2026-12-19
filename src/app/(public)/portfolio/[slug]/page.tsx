import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { buttonLinkClass } from '@/components/ui/button';
import { SAMPLE_PORTFOLIO } from '@/lib/data/site';

export function generateStaticParams() {
  return SAMPLE_PORTFOLIO.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = SAMPLE_PORTFOLIO.find((item) => item.slug === slug);
  if (!project) return { title: 'Project Not Found' };
  return { title: project.title, description: project.summary };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = SAMPLE_PORTFOLIO.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <Link
        href="/portfolio"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#525A70] hover:text-[#101426]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Portfolio
      </Link>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.isSample && <Badge variant="sample">Sample Case Study</Badge>}
          <Badge variant="violet">{project.category}</Badge>
        </div>
        <h1 className="text-3xl font-bold text-[#101426] sm:text-5xl">{project.title}</h1>
        <p className="text-base leading-relaxed text-[#525A70] sm:text-lg">{project.summary}</p>
        {project.isSample && (
          <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            {project.sampleNote}
          </p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card className="space-y-2">
          <h2 className="text-lg font-bold text-[#101426]">Challenge</h2>
          <p className="text-sm leading-relaxed text-[#525A70]">{project.challenge}</p>
        </Card>
        <Card className="space-y-2">
          <h2 className="text-lg font-bold text-[#101426]">Solution</h2>
          <p className="text-sm leading-relaxed text-[#525A70]">{project.solution}</p>
        </Card>
      </div>

      <Card className="space-y-3">
        <h2 className="text-lg font-bold text-[#101426]">Technology Used</h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="neutral">
              {tech}
            </Badge>
          ))}
        </div>
      </Card>

      <div className="pt-2">
        <Link href="/get-a-quote" className={buttonLinkClass('primary')}>
          Start a Similar Project
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
