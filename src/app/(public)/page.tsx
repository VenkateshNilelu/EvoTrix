import Link from 'next/link';
import { ArrowRight, Code2, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { buttonLinkClass } from '@/components/ui/button';
import { FaqAccordion } from '@/components/ui/faq-accordion';
import { CtaBand } from '@/components/sections/cta-band';
import {
  ALL_EIGHT_SERVICES,
  CORE_SERVICES,
  FAQS,
  PROCESS_STEPS,
  SAMPLE_PORTFOLIO,
  TECH_STACK_GROUPS,
  WHY_EVOTRIX,
} from '@/lib/data/site';

export default function HomePage() {
  return (
    <div>
      {/* 2. Hero Section */}
      <section className="relative overflow-hidden bg-[#101426] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl space-y-6">
            <Badge variant="cyan" className="bg-[#20C8D8]/15 text-[#20C8D8] border-[#20C8D8]/30">
              EVOTRIX &bull; Digital Solutions &amp; Engineering Studio
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Building What&apos;s Next.
            </h1>
            <p className="text-base leading-relaxed text-[#CBD0DF] sm:text-xl">
              We design and engineer scalable websites, custom web applications, e-commerce
              storefronts, and workflow automations built for clarity, security, and speed.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/get-a-quote" className={buttonLinkClass('primary')}>
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                Explore Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trusted Technology & Engineering Foundation (No fabricated client logos) */}
      <section className="border-b border-[#E2E6F0] bg-[#F7F8FC]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs font-medium text-[#525A70] sm:px-6 sm:text-sm">
          <span>Engineered on proven modern standards:</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[#101426]">
            <span>Next.js App Router</span>
            <span>TypeScript</span>
            <span>PostgreSQL &amp; RLS</span>
            <span>Tailwind CSS</span>
            <span>Playwright QA</span>
          </div>
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6855F5]">
              Services
            </p>
            <h2 className="text-2xl font-bold text-[#101426] sm:text-4xl">
              End-to-end digital capabilities
            </h2>
          </div>
          <Link href="/services" className={buttonLinkClass('outline')}>
            View All 8 Services
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICES.map((service) => (
            <Card key={service.slug} className="flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <h3 className="text-lg font-bold text-[#101426]">{service.title}</h3>
                <p className="text-sm leading-relaxed text-[#525A70]">{service.summary}</p>
              </div>
              <Link
                href={service.route}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#6855F5] hover:text-[#5642E6]"
              >
                Explore service <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {ALL_EIGHT_SERVICES.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="rounded-full border border-[#E2E6F0] bg-[#F7F8FC] px-3.5 py-1.5 text-xs font-medium text-[#101426] hover:border-[#6855F5]"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Selected Sample Work */}
      <section className="bg-[#F7F8FC] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#6855F5]">
                Selected Work
              </p>
              <h2 className="text-2xl font-bold text-[#101426] sm:text-4xl">
                Sample case studies &amp; blueprints
              </h2>
              <p className="text-sm text-[#525A70]">
                Clearly labelled demonstration projects showcasing our engineering and design
                standards.
              </p>
            </div>
            <Link href="/portfolio" className={buttonLinkClass('outline')}>
              Explore Portfolio
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {SAMPLE_PORTFOLIO.map((project) => (
              <Card key={project.slug} className="flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="sample">Sample Case Study</Badge>
                    <Badge variant="neutral">{project.category}</Badge>
                  </div>
                  <h3 className="text-lg font-bold text-[#101426]">{project.title}</h3>
                  <p className="text-sm leading-relaxed text-[#525A70]">{project.summary}</p>
                </div>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#6855F5] hover:text-[#5642E6]"
                >
                  Read case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose EVOTRIX */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6855F5]">
            Why EVOTRIX
          </p>
          <h2 className="text-2xl font-bold text-[#101426] sm:text-4xl">
            Built with engineering discipline
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_EVOTRIX.map((item, idx) => {
            const Icons = [Layers, ShieldCheck, Sparkles, Code2];
            const Icon = Icons[idx % Icons.length];
            return (
              <Card key={item.title} className="space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#6855F5]/10 text-[#6855F5]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#101426]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#525A70]">{item.description}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 7. Development Process */}
      <section className="bg-[#F7F8FC] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#6855F5]">
                Process
              </p>
              <h2 className="text-2xl font-bold text-[#101426] sm:text-4xl">
                How we take products from idea to production
              </h2>
            </div>
            <Link href="/process" className={buttonLinkClass('outline')}>
              Full Process
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {PROCESS_STEPS.map((item) => (
              <Card key={item.step} className="space-y-2 p-5">
                <span className="font-mono text-xs font-semibold text-[#6855F5]">{item.step}</span>
                <h3 className="text-base font-bold text-[#101426]">{item.title}</h3>
                <p className="text-xs leading-relaxed text-[#525A70]">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Technology Stack */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6855F5]">
            Technology Stack
          </p>
          <h2 className="text-2xl font-bold text-[#101426] sm:text-4xl">
            Modern, maintainable foundations
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK_GROUPS.map((group) => (
            <Card key={group.label} className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0E7C86]">
                {group.label}
              </h3>
              <ul className="space-y-1.5 text-sm text-[#101426]">
                {group.items.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      {/* 9. Client Enquiry CTA */}
      <CtaBand />

      {/* 10. FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="mb-8 text-center space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6855F5]">FAQ</p>
          <h2 className="text-2xl font-bold text-[#101426] sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>
        <FaqAccordion items={FAQS} />
      </section>
    </div>
  );
}
