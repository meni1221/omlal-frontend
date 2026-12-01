import { he } from '@/i18n';
import type { PlayerView, TurnRecord } from '@/api/types';
import { AssetIcon, Avatar } from '@/components/ui';
import { GuessedCardTile } from './GuessedCardTile';

export interface GuessHistoryProps {
  history: TurnRecord[];
  players: PlayerView[];
  meId: string;
  className?: string;
}

/**
 * Every player's already-guessed scenario cards, with their full texts.
 * Scores are hidden; only revealed cards are ever shown.
 */
export function GuessHistory({ history, players, meId, className }: GuessHistoryProps) {
  const withCards = players.filter((player) => player.guessedCards.length > 0);
  if (withCards.length === 0) return null;

  return (
    <div className={className} aria-label={he.table.guessedCards}>
      <div className="mb-1 flex items-center justify-between px-1">
        <span className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--color-text-secondary)]">
          <AssetIcon name="Stack" size={20} />
          {he.table.guessedCards}
        </span>
        <span dir="ltr" className="font-numeric text-[10px] font-bold text-[var(--color-blue-700)]">
          {withCards.reduce((total, player) => total + player.guessedCards.length, 0)}
        </span>
      </div>

      <div className="guess-history__players">
        {withCards.map((player) => {
          const guesses = history.filter((entry) => entry.result.playerId === player.id);
          const recent = player.guessedCards.slice(-2);
          return (
            <div key={player.id} className="guess-history__player">
              <div className="guess-history__who">
                <Avatar id={player.avatar} name={player.name} size="xs" decorative />
                <span className="truncate text-[10px] font-extrabold text-[var(--color-navy)]">
                  {player.id === meId ? he.common.you : player.name}
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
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
        })}
      </div>
    </div>
  );
}
