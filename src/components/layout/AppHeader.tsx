import type { ReactNode } from 'react';
import clsx from 'clsx';
import { he } from '@/i18n/he';
import { ChevronRightIcon } from '@/components/ui';

export interface AppHeaderProps {
  title: ReactNode;
  onBack?: () => void;
  backLabel?: string;
  right?: ReactNode;
  className?: string;
  center?: boolean;
}

export function AppHeader({
  title,
  onBack,
  backLabel = he.common.leave,
  right,
  className,
  center = false,
}: AppHeaderProps) {
  return (
    <header
      className={clsx('sticky top-0 bg-[var(--color-bg)]/95 backdrop-blur', className)}
      style={{ zIndex: 'var(--z-header)', paddingTop: 'var(--safe-top)' }}
    >
      <div className="flex h-14 items-center gap-2 px-3">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            aria-label={backLabel}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--color-navy)] transition hover:bg-[rgba(20,33,61,0.07)] active:scale-95"
          >
            <ChevronRightIcon size={24} />
          </button>
        ) : (
          <span className="w-1 shrink-0" aria-hidden="true" />
        )}
        <div
          className={clsx(
            'flex min-w-0 flex-1 items-center gap-1.5 font-display text-[17px] font-bold text-[var(--color-navy)]',
            center && 'justify-center text-center',
          )}
        >
          <img
            src="/logo.webp"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="h-6 w-auto shrink-0 object-contain"
          />
          <span className="truncate">{title}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1">{right}</div>
      </div>
    </header>
  );
}
