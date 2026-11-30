import { he } from '@/i18n';
import type { PlayerView } from '@/api/types';
import { AssetIcon, Avatar } from '@/components/ui';
import { BoltIcon, CrownIcon } from '@/components/ui/Icons';

export interface TurnBannerProps {
  player: PlayerView | null;
  isMyTurn: boolean;
  paused?: boolean;
}

/** Branded "now playing" ribbon — a game HUD element, not a generic status chip. */
export function TurnBanner({ player, isMyTurn, paused = false }: TurnBannerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={clsxTurn(isMyTurn, paused)}
    >
      <span className="turn-banner__token" aria-hidden="true">
        {player ? (
          <Avatar id={player.avatar} name={player.name} size="sm" decorative />
        ) : (
          <AssetIcon name="Dice" size={22} tone="orange" />
        )}
      </span>

      <span className="turn-banner__text">
        <span className="turn-banner__eyebrow">
          {paused ? he.game.pausedBanner : he.game.currentTurn}
        </span>
        <span className="turn-banner__name">
          {isMyTurn ? he.game.yourTurnNow : (player?.name ?? '—')}
        </span>
      </span>

      <span className="turn-banner__badge" aria-hidden="true">
        {isMyTurn ? <BoltIcon size={18} /> : <CrownIcon size={18} />}
      </span>
    </div>
  );
}

function clsxTurn(isMyTurn: boolean, paused: boolean): string {
  return [
    'turn-banner',
    isMyTurn ? 'turn-banner--mine' : 'turn-banner--other',
    paused ? 'turn-banner--paused' : '',
  ]
    .filter(Boolean)
    .join(' ');
}
