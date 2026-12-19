import { createServerSupabaseClient } from '@/lib/supabase/server';

export interface AdminSession {
  userId: string;
  email: string;
  role: 'admin';
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user || !user.email) {
    return null;
  }

  const { data: roleRow, error: roleError } = await supabase
    .from('user_roles')
    .select('role')
    .eq('user_id', user.id)
    .single();

  if (roleError || roleRow?.role !== 'admin') {
    return null;
  }

  return {
    userId: user.id,
    email: user.email,
    role: 'admin',
  };
}
