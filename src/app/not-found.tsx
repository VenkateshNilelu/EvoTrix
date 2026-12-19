import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-20">
      <div className="max-w-md text-center space-y-4">
        <p className="text-sm font-semibold text-[#6855F5]">404</p>
        <h1 className="text-3xl font-bold text-[#101426]">Page not found</h1>
        <p className="text-sm text-[#525A70]">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="min-h-11 px-5 inline-flex items-center rounded-lg bg-[#6855F5] text-white text-sm font-medium hover:bg-[#5642E6] transition-colors"
        >
          Back to EVOTRIX
        </Link>
      </div>
    </main>
  );
}
