import type { HTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

export type CardVariant = 'plain' | 'raised' | 'sticker' | 'inverse' | 'interactive';
export type CardPadding = 'compact' | 'default' | 'spacious' | 'none';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  children?: ReactNode;
}

const VARIANTS: Record<CardVariant, string> = {
  plain: 'bg-white border border-[var(--color-border-subtle)] shadow-[var(--shadow-sm)]',
  raised: 'bg-white border border-[var(--color-border)] shadow-[var(--shadow-card)]',
  sticker:
    'bg-white border-[3px] border-white shadow-[var(--shadow-card)] ring-1 ring-[var(--color-border)]',
  inverse:
    'bg-[var(--gradient-night)] text-white border border-[rgba(255,255,255,0.14)] shadow-[var(--shadow-card)]',
  interactive:
    'bg-white border border-[var(--color-border-subtle)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5 transition',
};

const PADDING: Record<CardPadding, string> = {
  none: '',
  compact: 'p-4',
  default: 'p-5',
  spacious: 'p-6',
};

export function Card({
  variant = 'plain',
  padding = 'default',
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-[var(--radius-card)]',
        VARIANTS[variant],
        PADDING[padding],
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
