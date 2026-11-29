import clsx from 'clsx';
import { he } from '@/i18n';

export interface ProgressDotsProps {
  submitted: number;
  total: number;
  className?: string;
}

export function ProgressDots({ submitted, total, className }: ProgressDotsProps) {
  const dots = Math.min(Math.max(total, 1), 8);
  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        {Array.from({ length: dots }).map((_, index) => (
          <span
            key={index}
            className={clsx(
              'progress-segment h-3 w-3 rounded-[4px] border-2 border-[var(--color-navy)] transition-colors',
              index < submitted
                ? 'bg-[var(--color-orange-400)]'
                : 'bg-[var(--color-surface-sunken)]',
            )}
          />
        ))}
      </span>
      <span className="font-numeric text-[12px] font-semibold tabular-nums text-[var(--color-text-secondary)]">
        {submitted}/{total}
      </span>
      <span className="sr-only" role="status" aria-live="polite">
        {he.game.guessProgress(submitted, total)}
      </span>
    </div>
  );
}
