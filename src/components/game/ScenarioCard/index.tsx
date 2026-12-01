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
  /** Turn number, printed in the card corners like a playing-card rank. */
  index?: number;
  className?: string;
  testId?: string;
}

function textClass(length: number): string {
  if (length <= 60) return 'text-[24px] leading-[30px] font-extrabold';
  if (length <= 110) return 'text-[20px] leading-[27px] font-extrabold';
  if (length <= 180) return 'text-[17px] leading-[23px] font-bold';
  return 'text-[15px] leading-[21px] font-bold';
}

/** Compact cards still show the whole scenario: smaller text, more lines. */
function compactTextClass(length: number): string {
  if (length <= 60) return 'text-[18px] leading-[23px] font-extrabold';
  if (length <= 110) return 'text-[15px] leading-[20px] font-bold';
  if (length <= 180) return 'text-[13px] leading-[18px] font-bold';
  return 'text-[12px] leading-[16px] font-bold';
}

/** Corner rank/suit mark, mirrored at the bottom like a real playing card. */
function Corner({ value, flipped = false }: { value: number; flipped?: boolean }) {
  return (
    <span
      dir="ltr"
      aria-hidden="true"
      className={clsx(
        'flex flex-col items-center leading-none text-[var(--color-cream)]',
        flipped && 'rotate-180',
      )}
    >
      <span className="font-numeric text-[17px] font-black tabular-nums">{value}</span>
      <span className="text-[11px] font-black tracking-tight">OMLAL</span>
    </span>
  );
}

export function ScenarioCard({
  card,
  loading = false,
  locked = false,
  revealed = false,
  compact = false,
  index = 1,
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
          'playing-card scenario-paper flex flex-col items-center justify-center gap-3 p-4',
          className,
        )}
        aria-busy="true"
        data-testid={testId}
      >
        <Skeleton className="h-4 w-16" rounded="full" />
        <div className="w-full space-y-2 px-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <p className="px-2 text-center text-[11px] font-medium text-[var(--color-cream)]/80">
          <span className="flex items-center gap-2">
            <img
              src={getLocale() === 'en' ? '/logo-en.svg' : '/logo.webp'}
              alt=""
              aria-hidden="true"
              width={40}
              height={28}
              className="h-7 w-auto object-contain opacity-90"
            />
            <span>{he.game.shuffling}</span>
          </span>
        </p>
      </div>
    );
  }

  const length = Array.from(card.text).length;
  const long = length > 180;

  return (
    <motion.article
      key={card.id}
      aria-label={he.game.cardLabel(index)}
      initial={reduceMotion ? false : { opacity: 0, rotateY: -68, y: 16, rotate: tilt - 2 }}
      animate={{ opacity: 1, rotateY: 0, y: 0, rotate: tilt }}
      transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(
        'playing-card scenario-paper relative flex flex-col items-center p-3',
        locked && 'saturate-[.95]',
        revealed ? 'ring-2 ring-[var(--color-orange-300)]' : 'ring-1 ring-white/25',
        className,
      )}
      data-testid={testId}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="flex w-full items-start justify-between gap-1">
        <Corner value={index} />
        <Badge tone="accent" size="sm">
          {card.category}
        </Badge>
      </div>

      <p
        className={clsx(
          'flex flex-1 items-center justify-center px-1 text-center text-[var(--color-cream)]',
          compact ? compactTextClass(length) : textClass(length),
          long && !expanded && 'line-clamp-8',
        )}
      >
        {card.text}
      </p>

      {long && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="min-h-[36px] rounded-full px-3 text-[11px] font-bold text-[var(--color-cream)] underline"
        >
          {expanded ? he.common.less : he.common.more}
        </button>
      )}

      <div className="flex w-full items-end justify-between gap-1">
        <img
          src={getLocale() === 'en' ? '/logo-en.svg' : '/logo.webp'}
          alt=""
          aria-hidden="true"
          width={96}
          height={28}
          draggable={false}
          className="pointer-events-none h-6 w-auto max-w-[52%] object-contain opacity-70"
        />
        <Corner value={index} flipped />
      </div>
    </motion.article>
  );
}
