import type { Metadata } from 'next';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { EnquiryForm } from '@/components/forms/enquiry-form';

export const metadata: Metadata = {
  title: 'Get a Quote',
  description: 'Request a tailored project quotation from EVOTRIX.',
};

export default function GetAQuotePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 space-y-8">
      <div className="space-y-3">
        <Badge variant="violet">Project Quotation</Badge>
        <h1 className="text-3xl font-bold text-[#101426] sm:text-5xl">Start a Project</h1>
        <p className="text-base leading-relaxed text-[#525A70]">
          Share your scope, budget range, and timeline so we can prepare a practical proposal.
        </p>
      </div>

      <Card>
        <EnquiryForm submitLabel="Request Quotation" />
      </Card>
    </div>
  );
}
