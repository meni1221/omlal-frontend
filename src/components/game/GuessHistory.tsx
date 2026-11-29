import { he } from '@/i18n';
import type { PlayerView, TurnRecord } from '@/api/types';
import { CardBack } from './CardBack';

export interface GuessHistoryProps {
  history: TurnRecord[];
  players: PlayerView[];
  meId: string;
  className?: string;
}

/**
 * The cards this player already guessed, with their original scenario texts.
 * Kept compact so the play screen never needs to scroll.
 */
export function GuessHistory({ history, players, meId, className }: GuessHistoryProps) {
  const me = players.find((player) => player.id === meId);
  const cards = me?.guessedCards ?? [];
  if (cards.length === 0) return null;

  const guesses = history.filter((entry) => entry.result.playerId === meId);
  const recent = cards.slice(-3);

  return (
    <div className={className} aria-label={he.table.guessedCards}>
      <div className="mb-1 flex items-center justify-between px-1">
        <span className="text-[10px] font-bold text-[var(--color-text-secondary)]">
          {he.table.myGuessedCards}
        </span>
        <span dir="ltr" className="font-numeric text-[10px] font-bold text-[var(--color-blue-700)]">
          {cards.length}
        </span>
      </div>
      <div className="flex flex-wrap items-stretch justify-center gap-1.5">
        {recent.map((card, index) => {
          const guess = guesses[guesses.length - recent.length + index]?.result.value;
          return (
            <div
              key={`${card.id}-${index}`}
              className="relative flex min-h-[52px] max-w-[112px] flex-1 flex-col justify-between overflow-hidden rounded-[8px] border-2 border-[var(--color-navy)] bg-[var(--color-blue-700)] p-1.5 text-[var(--color-cream)] shadow-[0_2px_0_var(--color-navy)]"
            >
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
        })}
      </div>
    </div>
  );
}
