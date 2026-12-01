import clsx from 'clsx';
import { getLocale, he } from '@/i18n';

export interface CardBackProps {
  className?: string;
  decorative?: boolean;
}

/**
 * Face-down OMLAL card. Every back carries the official game logo.
 */
export function CardBack({ className, decorative = true }: CardBackProps) {
  return (
    <div
      className={clsx('card-back-face', className)}
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : he.brandAlt}
    >
      <img
        src={getLocale() === 'en' ? '/logo-en.svg' : '/logo.webp'}
        alt={decorative ? '' : he.brandAlt}
        width={64}
        height={64}
        draggable={false}
        className="card-back-logo"
      />
    </div>
  );
}
