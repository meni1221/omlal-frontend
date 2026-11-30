import { CardBack } from '@/components/game/CardBack';
import type { PublicCard } from '@/api/types';

export interface GuessedCardTileProps {
  card: PublicCard;
  guess: number | null | undefined;
  revealed: boolean;
}

/**
 * A guessed card: full scenario text once revealed, otherwise only the logo back.
 * Nothing about an unrevealed card is exposed before the turn closes.
 */
export function GuessedCardTile({ card, guess, revealed }: GuessedCardTileProps) {
  if (!revealed) {
    return (
      <div className="flex min-h-[52px] w-[38px] shrink-0 flex-col items-center justify-center gap-1 rounded-[8px] border-2 border-[var(--color-navy)] bg-[var(--color-blue-700)] p-1 shadow-[0_2px_0_var(--color-navy)]">
        <CardBack className="!relative !h-7 !w-5 !border" />
        <span className="text-[8px] font-bold text-white/70">?</span>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[52px] max-w-[180px] flex-1 flex-col justify-between gap-1 overflow-hidden rounded-[8px] border-2 border-[var(--color-navy)] bg-[var(--color-blue-700)] p-1.5 text-[var(--color-cream)] shadow-[0_2px_0_var(--color-navy)]">
      <span className="line-clamp-3 text-[10px] font-semibold leading-[13px]">
        {card.text}
      </span>
      <span className="flex items-center justify-between gap-1">
        <CardBack className="!relative !h-3 !w-2 !rounded-[2px] !border" />
        <span dir="ltr" className="font-numeric text-[11px] font-black tabular-nums">
          {guess ?? '—'}
        </span>
      </span>
    </div>
  );
}
