import { CardBack } from '@/components/game/CardBack';
import type { PublicCard } from '@/api/types';

export interface GuessedCardTileProps {
  card: PublicCard;
  guess: number | null | undefined;
}

export function GuessedCardTile({ card, guess }: GuessedCardTileProps) {
  return (
    <div className="relative flex min-h-[52px] max-w-[112px] flex-1 flex-col justify-between overflow-hidden rounded-[8px] border-2 border-[var(--color-navy)] bg-[var(--color-blue-700)] p-1.5 text-[var(--color-cream)] shadow-[0_2px_0_var(--color-navy)]">
      <span className="line-clamp-2 text-[9px] font-semibold leading-[12px]">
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
