import clsx from 'clsx';
import { he } from '@/i18n';
import type { PlayerView, RoundView } from '@/api/types';
import { Avatar } from '@/components/ui';
import { BoltIcon, TrophyIcon } from '@/components/ui/Icons';

export interface PlayerSeatProps {
  player: PlayerView;
  meId: string;
  round: RoundView | null;
  targetCards: number;
  left: number;
  top: number;
}

export function PlayerSeat({ player, meId, round, targetCards, left, top }: PlayerSeatProps) {
  return (
    <div
      className={clsx(
        'game-seat',
        player.id === meId && 'game-seat--me',
        player.isReader && 'game-seat--reader',
        !player.connected && 'game-seat--away',
      )}
      style={{ left: `${left}%`, top: `${top}%` }}
      aria-label={he.table.seat(player.name, player.cards, targetCards)}
    >
      <span className="game-seat-main">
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
        {player.isReader && (
          <BoltIcon size={13} className="text-[var(--color-orange-600)]" />
        )}
        <span className="game-seat-cards">
          <TrophyIcon size={10} className="me-0.5 inline-block align-[-1px]" />
          {player.cards}
        </span>
        {round && player.hasGuessed && (
          <span className="game-seat-check" aria-label="✓">
            ✓
          </span>
        )}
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
