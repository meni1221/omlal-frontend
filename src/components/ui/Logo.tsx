import clsx from 'clsx';
import { getLocale, he } from '@/i18n';

export interface LogoProps {
  size?: number;
  className?: string;
  withWordmark?: boolean;
  inverse?: boolean;
}

/**
 * Official OMLAL logo (cartoon mascot on a blue burst with cream lettering).
 * The source file already contains the wordmark, so no second text mark is drawn.
 */
export function Logo({ size = 120, className, withWordmark = false, inverse = false }: LogoProps) {
  return (
    <div className={clsx('inline-flex items-center gap-3', className)}>
      <img
        src={getLocale() === 'en' ? '/logo-en.svg' : '/logo.webp'}
        alt={he.brandAlt}
        width={size}
        height={size}
        decoding="async"
        className={clsx(
          'select-none object-contain drop-shadow-[0_10px_18px_rgba(20,33,61,0.18)]',
          inverse && 'drop-shadow-[0_10px_22px_rgba(0,0,0,0.35)]',
        )}
        style={{ width: size, height: size }}
      />
      {withWordmark && (
        <span
          dir="ltr"
          className={clsx(
            'font-display text-[28px] font-black tracking-[-0.02em]',
            inverse ? 'text-white' : 'text-[var(--color-blue-700)]',
          )}
        >
          OMLAL
        </span>
      )}
    </div>
  );
}
