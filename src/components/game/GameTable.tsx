import clsx from 'clsx';
import { he } from '@/i18n/he';
import type { GamePhase, PlayerView, RoundView } from '@/api/types';
import { Avatar } from '@/components/ui';
import { BoltIcon, DeckIcon, TrophyIcon } from '@/components/ui/Icons';

export interface GameTableProps {
  players: PlayerView[];
  meId: string;
  round: RoundView | null;
  phase: GamePhase;
  targetCards: number;
  className?: string;
}

/**
 * The physical table: players seated around a blue felt surface with a face-down
 * deck pile in the middle. Pure presentation — all state comes from the server.
 */
export function GameTable({
  players,
  meId,
  round,
  phase,
  targetCards,
  className,
}: GameTableProps) {
  const total = Math.max(players.length, 1);
  const centerHint =
    phase === 'reveal' || phase === 'game_over'
      ? he.table.revealHint
      : he.table.deckHint;

  return (
    <div className={clsx('game-table', className)} aria-label={he.table.label}>
      {players.map((player, index) => {
        // Spread seats evenly around an ellipse; rotate so the host sits at the top.
        const angle = -Math.PI / 2 + (index / total) * Math.PI * 2;
        const left = 50 + Math.cos(angle) * 42;
        const top = 50 + Math.sin(angle) * 38;

        return (
          <div
            key={player.id}
            className={clsx(
              'game-seat',
              player.id === meId && 'game-seat--me',
              player.isReader && 'game-seat--reader',
              !player.connected && 'game-seat--away',
            )}
            style={{ left: `${left}%`, top: `${top}%` }}
            aria-label={he.table.seat(player.name, player.cards, targetCards)}
          >
            <Avatar
              id={player.avatar}
              name={player.name}
              size="xs"
              muted={!player.connected}
              decorative
            />
            <span className="game-seat-name">
              {player.name}
              {player.isBot ? ` · ${he.bots.badge}` : ''}
            </span>
            {player.isReader && <BoltIcon size={13} className="text-[var(--color-orange-600)]" />}
            <span className="game-seat-cards">
              <TrophyIcon size={10} className="me-0.5 inline-block align-[-1px]" />
              {player.cards}
            </span>
            {round && player.hasGuessed && (
              <span className="game-seat-check" aria-label="✓">
                ✓
              </span>
            )}
          </div>
        );
      })}

      <div className="game-table-center">
        <div className="card-back-stack" aria-label={he.table.deck}>
          <span className="card-back card-back--2" aria-hidden="true" />
          <span className="card-back card-back--1" aria-hidden="true" />
          <span className="card-back card-back--top" aria-hidden="true">
            <DeckIcon size={30} className="text-[var(--color-orange-300)]" />
            <span className="card-back-mark">אומלל</span>
          </span>
        </div>
        <span className="game-table-center-label">{centerHint}</span>
      </div>
    </div>
  );
}
