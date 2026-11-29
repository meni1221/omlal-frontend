import type { ReactNode } from 'react';
import clsx from 'clsx';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export interface EmptyStateProps {
  title: string;
  body?: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  icon?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  body,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondary,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <Card
      variant="plain"
      padding="spacious"
      className={clsx('flex flex-col items-center text-center', className)}
      role="status"
    >
      <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-blue-100)] text-[var(--color-blue-700)]">
        {icon ?? (
          <svg width="34" height="34" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path
              d="M24 7c8 0 14 6 14 13 0 8-6 13-14 13S10 28 10 20C10 13 16 7 24 7Z"
              fill="var(--color-blue-200)"
              stroke="var(--color-blue-700)"
              strokeWidth="2"
            />
            <circle cx="19" cy="20" r="1.8" fill="var(--color-navy)" />
            <circle cx="29" cy="20" r="1.8" fill="var(--color-navy)" />
            <path
              d="M19 27c1.7 2 3.3 3 5 3s3.3-1 5-3"
              stroke="var(--color-navy)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M31 34l4 5" stroke="var(--color-orange-400)" strokeWidth="3" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <h2 className="font-display text-[20px] font-extrabold text-[var(--color-navy)]">{title}</h2>
      {body && (
        <p className="mt-2 max-w-[32ch] text-[14px] leading-5 text-[var(--color-text-secondary)]">
          {body}
        </p>
      )}
      {(actionLabel || secondaryLabel) && (
        <div className="mt-5 flex w-full flex-col gap-2">
          {actionLabel && onAction && (
            <Button variant="primary" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {secondaryLabel && onSecondary && (
            <Button variant="ghost" onClick={onSecondary}>
              {secondaryLabel}
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
