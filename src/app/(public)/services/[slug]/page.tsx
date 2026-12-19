import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CORE_SERVICES } from '@/lib/data/site';
import { ServiceDetailView } from '@/components/sections/service-detail-view';
import { CtaBand } from '@/components/sections/cta-band';

export function generateStaticParams() {
  return CORE_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = CORE_SERVICES.find((item) => item.slug === slug);
  if (!service) return { title: 'Service Not Found' };
  return { title: service.title, description: service.summary };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = CORE_SERVICES.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <>
      <ServiceDetailView service={service} />
      <CtaBand />
    </>
  );
}
