import type { ReactNode } from 'react';
import clsx from 'clsx';
import { he } from '@/i18n';
import { AssetIcon } from '@/components/ui';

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
            className="exit-button flex min-h-[46px] shrink-0 items-center gap-2 rounded-[var(--radius-md)] px-3 font-display text-[13px] font-extrabold text-[var(--color-navy)]"
          >
            <span className="exit-button__icon" aria-hidden="true">
              <AssetIcon name="Quit" size={28} tone="orange" />
            </span>
            <span>{backLabel}</span>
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
          <span className="truncate">{title}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1">{right}</div>
      </div>
    </header>
  );
}
