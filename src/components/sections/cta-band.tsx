import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { buttonLinkClass } from '@/components/ui/button';

export function CtaBand({
  title = 'Ready to build what’s next?',
  description = 'Share your project goals and receive a clear architecture and quotation plan.',
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="rounded-3xl bg-[#101426] px-6 py-12 text-white sm:px-12 sm:py-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
            <p className="text-sm sm:text-base text-[#CBD0DF]">{description}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/get-a-quote" className={buttonLinkClass('primary')}>
              Get a Free Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
