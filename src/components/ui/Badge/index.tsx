import type { HTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

export type BadgeTone = 'neutral' | 'brand' | 'accent' | 'success' | 'danger';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: BadgeSize;
  icon?: ReactNode;
  children: ReactNode;
}

const TONES: Record<BadgeTone, string> = {
  neutral:
    'bg-[var(--color-surface-sunken)] text-[var(--color-navy)] border border-[rgba(20,33,61,0.08)]',
  brand:
    'bg-[var(--color-blue-100)] text-[var(--color-blue-800)] border border-[var(--color-blue-200)]',
  accent:
    'bg-[var(--color-orange-100)] text-[#8a4208] border border-[var(--color-orange-200)]',
  success:
    'bg-[var(--color-success-soft)] text-[var(--color-success-700)] border border-[#b7ecd8]',
  danger:
    'bg-[var(--color-danger-soft)] text-[var(--color-danger-700)] border border-[#ffc9cc]',
};

const SIZES: Record<BadgeSize, string> = {
  sm: 'min-h-[20px] px-2 text-[11px] leading-4',
  md: 'min-h-[24px] px-2.5 text-[12px] leading-4',
  lg: 'min-h-[28px] px-3 text-[13px] leading-5',
};

export function Badge({
  tone = 'neutral',
  size = 'md',
  icon,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex max-w-full items-center gap-1 rounded-full font-semibold whitespace-nowrap',
        TONES[tone],
        SIZES[size],
        className,
      )}
      {...rest}
    >
      {icon}
      <span className="truncate">{children}</span>
    </span>
  );
}
