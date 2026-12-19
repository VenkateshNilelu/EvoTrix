'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/orders';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError('Supabase is not configured in .env.local yet.');
      return;
    }

    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (signInError) {
      const msg = signInError.message.toLowerCase();
      setError(
        msg.includes('email not confirmed')
          ? 'Please confirm your email first (check your inbox, or turn off "Confirm email" in Supabase Auth settings).'
          : signInError.message,
      );
      return;
    }

    router.push(nextPath);
    router.refresh();
  }

  return (
    <Card className="w-full max-w-md space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-[#101426]">Customer Sign In</h1>
        <p className="text-sm text-[#525A70]">
          Sign in to purchase design files, track customisations, and download from Order History.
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

      <p className="text-center text-xs text-[#525A70]">
        New customer?{' '}
        <Link href="/signup" className="font-semibold text-[#6855F5] underline">
          Create an account
        </Link>
      </p>
    </Card>
  );
}

export default function CustomerLoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-[#F7F8FC] px-4 py-14">
      <Suspense fallback={<Card className="w-full max-w-md p-6">Loading...</Card>}>
        <LoginFormInner />
      </Suspense>
    </div>
  );
}
