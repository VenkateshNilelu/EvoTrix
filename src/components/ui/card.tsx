import { cn } from '@/lib/utils';

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[#E2E6F0] bg-white p-6 transition-shadow hover:shadow-sm',
        className,
      )}
    >
      {children}
    </div>
  );
}
