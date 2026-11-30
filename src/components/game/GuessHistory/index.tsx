import { he } from '@/i18n';
import type { PlayerView, TurnRecord } from '@/api/types';
import { GuessedCardTile } from './GuessedCardTile';

export interface GuessHistoryProps {
  history: TurnRecord[];
  players: PlayerView[];
  meId: string;
  className?: string;
}

/** The scenario texts this player already guessed, shown compactly on screen. */
export function GuessHistory({ history, players, meId, className }: GuessHistoryProps) {
  const me = players.find((player) => player.id === meId);
  const cards = me?.guessedCards ?? [];
  if (cards.length === 0) return null;

  const guesses = history.filter((entry) => entry.result.playerId === meId);
  const recent = cards.slice(-4);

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
        {recent.map((card, index) => (
          <GuessedCardTile
            key={`${card.id}-${index}`}
            card={card}
            revealed
            guess={guesses[guesses.length - recent.length + index]?.result.value}
          />
        ))}
      </div>
    </div>
  );
}
