import Link from 'next/link';

export function BrandLogo({ theme = 'dark' }: { theme?: 'dark' | 'light' }) {
  const textColor = theme === 'light' ? 'text-white' : 'text-[#101426]';
  const boxFill = theme === 'light' ? '#1E2542' : '#101426';

  return (
    <Link
      href="/"
      className="inline-flex min-h-11 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6855F5]"
      aria-label="EVOTRIX Home"
    >
      <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill={boxFill} />
        <polygon points="32,10 52,21 32,32 12,21" fill="#20C8D8" />
        <polygon points="12,21 32,32 32,54 12,43" fill="#FFFFFF" />
        <polygon points="52,21 32,32 32,54 52,43" fill="#6855F5" />
        <polygon points="20,28 28,32.5 28,37 20,32.5" fill="#101426" />
        <polygon points="20,36 28,40.5 28,45 20,40.5" fill="#101426" />
        <polygon points="37,33 45,28.5 41,42 37,44.5" fill="#101426" />
      </svg>
      <span className={`font-bold text-lg tracking-wider ${textColor}`}>EVOTRIX</span>
    </Link>
  );
}
