import type { Metadata } from 'next';
import { Mail, MapPin } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { EnquiryForm } from '@/components/forms/enquiry-form';
import { SITE_CONFIG } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact EVOTRIX to discuss your website, web application, or automation project.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6855F5]">
              Contact
            </p>
            <h1 className="text-3xl font-bold text-[#101426] sm:text-4xl">Let&apos;s talk</h1>
            <p className="text-sm leading-relaxed text-[#525A70]">
              Have a question or want to explore a partnership? Send us a message and we&apos;ll
              follow up via your preferred channel.
            </p>
          </div>

          <Card className="space-y-4 bg-[#F7F8FC]">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-[#6855F5]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase text-[#525A70]">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-sm font-medium text-[#101426] hover:text-[#6855F5]"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-[#6855F5]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase text-[#525A70]">Location</p>
                <p className="text-sm font-medium text-[#101426]">{SITE_CONFIG.location}</p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="lg:col-span-2">
          <h2 className="mb-6 text-xl font-bold text-[#101426]">Send a Message</h2>
          <EnquiryForm submitLabel="Send Message" />
        </Card>
      </div>
    </div>
  );
}
