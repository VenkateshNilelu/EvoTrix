'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BrandLogo } from '@/components/layout/brand-logo';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError('Supabase environment variables are not configured yet.');
      return;
    }

    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (signInError) {
      setError('Invalid credentials or unauthorized account.');
      return;
    }

    router.push('/admin');
    router.refresh();
  }

  return (
    <main className="flex-1 bg-[#F7F8FC] flex items-center justify-center px-4 py-16">
      <Card className="w-full max-w-md space-y-6">
        <div className="space-y-2">
          <BrandLogo theme="dark" />
          <h1 className="pt-2 text-2xl font-bold text-[#101426]">Admin Sign In</h1>
          <p className="text-sm text-[#525A70]">
            Authorized EVOTRIX administrators only. Public registration is disabled.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#101426]">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-11 rounded-lg border border-[#E2E6F0] px-3.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[#101426]">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-11 rounded-lg border border-[#E2E6F0] px-3.5 text-sm"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </p>
          )}

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="text-center">
          <Link href="/" className="text-xs text-[#525A70] hover:text-[#101426]">
            &larr; Back to public website
          </Link>
        </div>
      </Card>
    </main>
  );
}
