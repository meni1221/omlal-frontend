import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import clsx from 'clsx';
import { getLocale, he } from '@/i18n';
import type { PublicCard } from '@/api/types';
import { stableHash } from '@/lib/avatars';
import { Badge, Skeleton } from '@/components/ui';

export interface ScenarioCardProps {
  card: PublicCard | null;
  loading?: boolean;
  locked?: boolean;
  revealed?: boolean;
  compact?: boolean;
  className?: string;
  testId?: string;
}

function textClass(length: number): string {
  if (length <= 60) return 'text-[28px] leading-[34px] font-extrabold';
  if (length <= 110) return 'text-[24px] leading-[30px] font-extrabold';
  if (length <= 180) return 'text-[20px] leading-[27px] font-bold';
  return 'text-[18px] leading-[26px] font-bold';
}

export function ScenarioCard({
  card,
  loading = false,
  locked = false,
  revealed = false,
  compact = false,
  className,
  testId,
}: ScenarioCardProps) {
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  const tilt = useMemo(() => {
    if (!card) return -1.2;
    return stableHash(card.id) % 2 === 0 ? -1.2 : 1.4;
  }, [card]);

  if (!card || loading) {
    return (
      <div
        className={clsx(
          'flex w-full flex-col justify-center gap-4 rounded-[28px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)]',
          compact ? 'min-h-[140px]' : 'min-h-[220px]',
          className,
        )}
        aria-busy="true"
        data-testid={testId}
      >
        <Skeleton className="h-6 w-20" rounded="full" />
        <div className="space-y-3">
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-5/6" />
          <Skeleton className="h-6 w-2/3" />
        </div>
        <p className="text-center text-[13px] font-medium text-[var(--color-text-secondary)]">
          {he.game.shuffling}
        </p>
      </div>
    );
  }

  const length = Array.from(card.text).length;
  const long = length > 180;

  return (
    <motion.article
      key={card.id}
      aria-label="קלף תרחיש"
      initial={reduceMotion ? false : { opacity: 0, rotateY: -68, y: 20, rotate: tilt - 2 }}
      animate={{ opacity: 1, rotateY: 0, y: 0, rotate: tilt }}
      transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(
        'scenario-paper relative flex w-full flex-col gap-3 rounded-[28px] border p-6',
        compact ? 'min-h-[140px]' : 'min-h-[220px]',
        locked && 'saturate-[.95]',
        revealed
          ? 'border-[3px] border-[color:var(--color-orange-300)]'
          : 'border-[var(--color-border-subtle)]',
        className,
      )}
      data-testid={testId}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="flex items-start justify-between gap-2">
        <Badge tone="accent" size="md">
          {card.category}
        </Badge>
        {revealed && (
          <Badge tone="neutral" size="sm">
            {he.reveal.title}
          </Badge>
        )}
      </div>

      <p
        className={clsx(
          'flex-1 text-center text-[var(--color-navy)]',
          compact ? 'text-[18px] leading-[26px] font-bold' : textClass(length),
          long && !expanded && 'line-clamp-4',
        )}
      >
        {card.text}
      </p>

      {long && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="mx-auto min-h-[44px] rounded-full px-4 text-[13px] font-bold text-[var(--color-blue-700)]"
        >
          {expanded ? he.common.less : 'קראו עוד'}
        </button>
      )}

      <img
        src={getLocale() === 'en' ? '/logo-en.svg' : '/logo.webp'}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute bottom-1.5 start-1/2 h-7 w-auto max-w-[46%] -translate-x-1/2 object-contain opacity-[0.14]"
      />
    </motion.article>
  );
}
