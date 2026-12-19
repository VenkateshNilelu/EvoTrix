import type { Metadata } from 'next';
import { Card } from '@/components/ui/card';
import { CtaBand } from '@/components/sections/cta-band';
import { PROCESS_STEPS } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Process',
  description: 'How EVOTRIX plans, designs, engineers, tests, and launches digital products.',
};

export default function ProcessPage() {
  return (
    <div>
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6855F5]">
            Delivery Process
          </p>
          <h1 className="text-3xl font-bold text-[#101426] sm:text-5xl">
            Structured, transparent execution
          </h1>
          <p className="text-base leading-relaxed text-[#525A70] sm:text-lg">
            Every engagement moves through five clear checkpoints with documented deliverables and
            owner sign-off.
          </p>
        </div>

        <div className="space-y-4">
          {PROCESS_STEPS.map((item) => (
            <Card key={item.step} className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
              <span className="font-mono text-lg font-bold text-[#6855F5]">{item.step}</span>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#101426]">{item.title}</h2>
                <p className="text-sm leading-relaxed text-[#525A70]">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
