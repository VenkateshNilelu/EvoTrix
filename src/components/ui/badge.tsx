import { cn } from '@/lib/utils';

export function Badge({
  children,
  variant = 'neutral',
  className,
}: {
  children: React.ReactNode;
  variant?: 'neutral' | 'violet' | 'cyan' | 'sample';
  className?: string;
}) {
  const styles = {
    neutral: 'bg-[#F7F8FC] text-[#525A70] border-[#E2E6F0]',
    violet: 'bg-[#6855F5]/10 text-[#5642E6] border-[#6855F5]/20',
    cyan: 'bg-[#20C8D8]/15 text-[#0E7C86] border-[#20C8D8]/30',
    sample: 'bg-amber-50 text-amber-900 border-amber-200',
  }[variant];

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        styles,
        className,
      )}
    >
      {children}
    </span>
  );
}
