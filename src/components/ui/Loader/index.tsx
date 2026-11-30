import clsx from 'clsx';
import { he } from '@/i18n';
import { Logo } from '@/components/ui/Logo';

export interface LoaderProps {
  variant?: 'inline' | 'page' | 'dots';
  label?: string;
  className?: string;
}

export function Loader({ variant = 'page', label, className }: LoaderProps) {
  if (variant === 'inline') {
    return (
      <svg
        className={clsx('animate-spin', className)}
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        role="status"
        aria-label={label ?? he.common.loading}
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'dots') {
    return (
      <span
        className={clsx('inline-flex items-center gap-1.5', className)}
        role="status"
        aria-label={label ?? he.common.loading}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="animate-dot inline-block h-2 w-2 rounded-full bg-[var(--color-blue-500)]"
            style={{ animationDelay: `${i * 120}ms` }}
          />
        ))}
      </span>
    );
  }

  return (
    <div
      className={clsx('flex flex-col items-center justify-center gap-4 py-10', className)}
      role="status"
      aria-live="polite"
    >
      <div className="loading-logo relative flex h-24 w-24 items-center justify-center">
        <span className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-t-[var(--color-orange-500)]" />
        <Logo size={72} />
      </div>
      <p className="text-[14px] font-medium text-[var(--color-text-secondary)]">
        {label ?? he.common.loading}
      </p>
    </div>
  );
}

export function Skeleton({
  className,
  rounded = 'md',
}: {
  className?: string;
  rounded?: 'sm' | 'md' | 'full';
}) {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        'skeleton',
        rounded === 'full' ? 'rounded-full' : rounded === 'sm' ? 'rounded-[10px]' : 'rounded-[16px]',
        className,
      )}
    />
  );
}
