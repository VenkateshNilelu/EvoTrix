import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How EVOTRIX collects, uses, and protects enquiry data.',
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 space-y-6 text-sm leading-relaxed text-[#525A70]">
      <h1 className="text-3xl font-bold text-[#101426]">Privacy Policy</h1>
      <p>Effective date: December 2026</p>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101426]">1. Information We Collect</h2>
        <p>
          When you submit a contact or quotation enquiry on evotrix.co, we collect your name,
          email address, optional phone number, company name, project details, and optional
          reference URL solely to respond to your request.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101426]">2. Data Security &amp; Access</h2>
        <p>
          Enquiry records are stored securely in PostgreSQL with Row Level Security enabled. Only
          authorized EVOTRIX administrators can view or manage enquiry submissions. We do not sell
          or rent your personal information to third parties.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101426]">3. Contact &amp; Deletion Requests</h2>
        <p>
          To request access to or deletion of your enquiry data, email{' '}
          <a href="mailto:hello@evotrix.co" className="text-[#6855F5] underline">
            hello@evotrix.co
          </a>
          .
        </p>
      </section>
    </article>
  );
}
