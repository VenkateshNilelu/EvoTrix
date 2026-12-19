'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function CustomerSignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setMsg({ ok: false, text: 'Supabase is not configured in .env.local yet.' });
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    setLoading(false);

    if (error) {
      setMsg({ ok: false, text: error.message });
      return;
    }

    if (data.session) {
      router.push('/orders');
      router.refresh();
      return;
    }

    setMsg({
      ok: true,
      text: 'Account created! Check your email inbox to confirm your account before signing in.',
    });
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-[#F7F8FC] px-4 py-14">
      <Card className="w-full max-w-md space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-[#101426]">Create Customer Account</h1>
          <p className="text-sm text-[#525A70]">
            Your purchases and customisation downloads are securely linked to your account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-[#101426]">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full min-h-11 rounded-lg border border-[#E2E6F0] px-3.5 text-sm"
            />
          </div>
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
              Password (min 6 characters)
            </label>
            <input
              id="password"
              type="password"
              minLength={6}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-11 rounded-lg border border-[#E2E6F0] px-3.5 text-sm"
            />
          </div>

          {msg && (
            <p
              role="status"
              className={`rounded-lg px-3 py-2 text-xs ${
                msg.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'
              }`}
            >
              {msg.text}
            </p>
          )}

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>

        <p className="text-center text-xs text-[#525A70]">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-[#6855F5] underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
