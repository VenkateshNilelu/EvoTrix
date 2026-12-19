import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Terms governing the use of the EVOTRIX website and project enquiries.',
};

export default function TermsAndConditionsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 space-y-6 text-sm leading-relaxed text-[#525A70]">
      <h1 className="text-3xl font-bold text-[#101426]">Terms &amp; Conditions</h1>
      <p>Effective date: December 2026</p>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101426]">1. Website Use</h2>
        <p>
          This website is operated by EVOTRIX (evotrix.co) to present agency capabilities,
          clearly labelled sample case studies, and project enquiry channels.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101426]">2. Quotations &amp; Engagements</h2>
        <p>
          Submitting an enquiry or quotation request does not create a binding contract. Project
          scope, pricing, timelines, and deliverables are governed exclusively by a mutually signed
          statement of work.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101426]">3. Intellectual Property</h2>
        <p>
          EVOTRIX brand marks, copy, and original site assets remain the property of EVOTRIX.
          Sample client case studies are displayed strictly for demonstration purposes.
        </p>
      </section>
    </article>
  );
}
