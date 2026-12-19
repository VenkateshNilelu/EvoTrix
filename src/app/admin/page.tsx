import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
import { createServiceRoleClient } from '@/lib/supabase/server';
import { AdminDashboardClient } from '@/components/admin/admin-dashboard-client';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  const db = createServiceRoleClient();
  if (!db) {
    redirect('/admin/login');
  }

  const [productsRes, formatsRes, offersRes, ordersRes, customRes] = await Promise.all([
    db.from('products').select('*').order('created_at', { ascending: false }),
    db.from('product_formats').select('*').order('created_at', { ascending: true }),
    db.from('offers').select('*').order('created_at', { ascending: false }),
    db.from('orders').select('*').order('created_at', { ascending: false }),
    db.from('custom_requests').select('*').order('created_at', { ascending: false }),
  ]);

  return (
    <AdminDashboardClient
      adminEmail={session.email}
      products={productsRes.data ?? []}
      formats={formatsRes.data ?? []}
      offers={offersRes.data ?? []}
      orders={ordersRes.data ?? []}
      customRequests={customRes.data ?? []}
    />
  );
}
