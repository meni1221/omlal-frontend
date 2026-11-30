import type { CSSProperties } from 'react';
import clsx from 'clsx';
import { he } from '@/i18n';
import type { PlayerView, RoundView } from '@/api/types';
import { Avatar } from '@/components/ui';

export interface PlayerSeatProps {
  player: PlayerView;
  meId: string;
  round: RoundView | null;
  targetCards: number;
  left: number;
  top: number;
  dealIndex?: number;
}

export function PlayerSeat({
  player,
  meId,
  round,
  targetCards,
  left,
  top,
  dealIndex = 0,
}: PlayerSeatProps) {
  return (
    <div
      className={clsx(
        'game-seat',
        player.id === meId && 'game-seat--me',
        player.isReader && 'game-seat--reader',
        !player.connected && 'game-seat--away',
      )}
      style={
        {
          left: `${left}%`,
          top: `${top}%`,
          '--deal-index': dealIndex,
        } as CSSProperties
      }
      title={he.table.seat(player.name, player.cards, targetCards)}
      aria-label={he.table.seat(player.name, player.cards, targetCards)}
      data-guessed={round && player.hasGuessed ? 'true' : undefined}
    >
      <span className="game-seat-main">
        <Avatar
          id={player.avatar}
          name={player.name}
          size="xs"
          muted={!player.connected}
          decorative
        />
        <span className="game-seat-name">{player.name}</span>
        <span className="game-seat-cards">{player.cards}</span>
      </span>
      {player.cards > 0 && (
        <span className="game-seat-deck" aria-label={he.table.cardsWon(player.cards)}>
          {Array.from({ length: Math.min(player.cards, 10) }, (_, index) => (
            <span key={index} className="won-card" />
          ))}
        </span>
      )}
    </div>
  );
}
