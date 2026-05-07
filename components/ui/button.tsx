import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-loan text-white hover:bg-loan-bright shadow-glow active:scale-[0.98] transition-all',
  secondary:
    'bg-bg-elevated text-ink hover:bg-bg-card border border-line hover:border-line-strong transition-all',
  ghost: 'text-ink-dim hover:text-ink hover:bg-bg-elevated transition-colors',
  danger:
    'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30 transition-colors'
};

const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs rounded-lg',
  md: 'h-11 px-5 text-sm rounded-xl',
  lg: 'h-14 px-7 text-base rounded-2xl'
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium tracking-tight whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
