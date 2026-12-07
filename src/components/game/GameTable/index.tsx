import clsx from 'clsx';
import { he } from '@/i18n';
import type { GamePhase, PlayerView, RoundView } from '@/api/types';
import { DeckStack } from './DeckStack';
import { PlayerSeat } from './PlayerSeat';

export interface GameTableProps {
  players: PlayerView[];
  meId: string;
  round: RoundView | null;
  phase: GamePhase;
  targetCards: number;
  className?: string;
}

/** Table surface with player seats and the face-down deck in the middle. */
export function GameTable({
  players,
  meId,
  round,
  phase,
  targetCards,
  className,
}: GameTableProps) {
  const total = Math.max(players.length, 1);
  const hint =
    phase === 'reveal' || phase === 'game_over'
      ? he.table.revealHint
      : he.table.deckHint;

  return (
    <div className={clsx('game-table', className)} aria-label={he.table.label}>
      {players.map((player, index) => {
        // Start at the right edge so seats never sit behind the centre deck.
        const angle = (index / total) * Math.PI * 2;
        return (
          <PlayerSeat
            key={player.id}
            player={player}
            meId={meId}
            round={round}
            targetCards={targetCards}
            left={50 + Math.cos(angle) * 30}
            top={50 + Math.sin(angle) * 37}
            dealIndex={index}
          />
        );
      })}
      <DeckStack roundIndex={round?.index} hint={hint} />
    </div>
  );
}
