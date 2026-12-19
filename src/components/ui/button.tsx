import * as React from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: 'bg-[#6855F5] text-white hover:bg-[#5642E6] shadow-xs',
  secondary: 'bg-[#101426] text-white hover:bg-[#1E2542]',
  outline: 'border border-[#E2E6F0] bg-white text-[#101426] hover:bg-[#F7F8FC]',
  ghost: 'text-[#101426] hover:bg-[#F7F8FC]',
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ className, variant = 'primary', ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6855F5] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    />
  );
}

export function buttonLinkClass(variant: Variant = 'primary', className?: string) {
  return cn(
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6855F5]',
    VARIANT_CLASSES[variant],
    className,
  );
}
