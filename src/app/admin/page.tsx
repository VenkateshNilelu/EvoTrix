import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { AdminDashboardClient } from '@/components/admin/admin-dashboard-client';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    redirect('/admin/login');
  }

  const [enquiriesRes, projectsRes, servicesRes, faqsRes, testimonialsRes, settingsRes] =
    await Promise.all([
      supabase.from('enquiries').select('*').order('created_at', { ascending: false }),
      supabase.from('portfolio_projects').select('*').order('created_at', { ascending: false }),
      supabase.from('services').select('*').order('sort_order', { ascending: true }),
      supabase.from('faqs').select('*').order('sort_order', { ascending: true }),
      supabase.from('testimonials').select('*').order('created_at', { ascending: false }),
      supabase.from('site_settings').select('*').order('key', { ascending: true }),
    ]);

  return (
    <AdminDashboardClient
      adminEmail={session.email}
      enquiries={enquiriesRes.data ?? []}
      projects={projectsRes.data ?? []}
      services={servicesRes.data ?? []}
      faqs={faqsRes.data ?? []}
      testimonials={testimonialsRes.data ?? []}
      settings={settingsRes.data ?? []}
    />
  );
}
