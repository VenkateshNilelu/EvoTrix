'use client';

import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-16">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#101426]">Something went wrong</h1>
        <p className="text-sm text-[#525A70]">
          An unexpected error occurred. Please try again or return to the homepage.
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="min-h-11 px-5 rounded-lg bg-[#6855F5] text-white text-sm font-medium hover:bg-[#5642E6] transition-colors cursor-pointer"
          >
            Try again
          </button>
          <Link
            href="/"
            className="min-h-11 px-5 inline-flex items-center rounded-lg border border-[#E2E6F0] text-sm font-medium text-[#101426] hover:bg-[#F7F8FC] transition-colors"
          >
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
