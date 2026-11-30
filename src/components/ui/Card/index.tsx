import type { HTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

export type CardVariant = 'plain' | 'raised' | 'sticker' | 'inverse' | 'interactive';
export type CardPadding = 'compact' | 'default' | 'spacious' | 'none';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  children?: ReactNode;
}

/** Every surface follows the same toy-block anatomy: navy outline + hard edge. */
const VARIANTS: Record<CardVariant, string> = {
  plain: 'oml-panel',
  raised: 'oml-panel oml-panel--raised',
  sticker: 'oml-panel oml-panel--sticker',
  inverse: 'oml-panel oml-panel--inverse text-[var(--color-cream)]',
  interactive: 'oml-panel oml-panel--interactive',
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
        'oml-card',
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
