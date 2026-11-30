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
  neutral: 'oml-chip oml-chip--neutral text-[var(--color-navy)]',
  brand: 'oml-chip oml-chip--brand text-[var(--color-cream)]',
  accent: 'oml-chip oml-chip--accent text-[var(--color-navy)]',
  success: 'oml-chip oml-chip--success text-[var(--color-navy)]',
  danger: 'oml-chip oml-chip--danger text-[var(--color-navy)]',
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
        'inline-flex max-w-full items-center gap-1 font-display font-extrabold whitespace-nowrap',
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
