import clsx from 'clsx';
import { he } from '@/i18n';
import type { GamePhase, PlayerView } from '@/api/types';
import { Avatar, Badge, CrownIcon } from '@/components/ui';

export interface ScoreBoardProps {
  players: PlayerView[];
  targetCards: number;
  winnerIds?: string[];
  phase?: GamePhase;
  meId?: string | null;
  variant?: 'strip' | 'sheet' | 'final';
  onOpenSheet?: () => void;
  className?: string;
}

function rankMap(players: PlayerView[]): Map<string, number> {
  const sorted = [...players].sort((a, b) => b.cards - a.cards);
  const map = new Map<string, number>();
  for (const player of sorted) {
    const rank = sorted.filter((p) => p.cards > player.cards).length + 1;
    map.set(player.id, rank);
  }
  return map;
}

function PipBar({ cards, target }: { cards: number; target: number }) {
  const total = Math.min(target, 10);
  return (
    <span className="flex items-center gap-[2px]" aria-hidden="true">
      {Array.from({ length: total }).map((_, index) => {
        const filled = index < cards;
        return (
          <span
            key={index}
            className="h-2 w-1.5 rounded-[3px]"
            style={{
              background: filled
                ? cards >= target - 2
                  ? 'var(--color-orange-500)'
                  : 'var(--color-blue-500)'
                : 'var(--color-surface-sunken)',
            }}
          />
        );
      })}
    </span>
  );
}

export function ScoreBoard({
  players,
  targetCards,
  winnerIds = [],
  phase,
  meId = null,
  variant = 'sheet',
  onOpenSheet,
  className,
}: ScoreBoardProps) {
  if (variant === 'strip') {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onOpenSheet}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onOpenSheet?.();
          }
        }}
        aria-label={he.a11y.scoreboardStrip}
        className={clsx(
          'no-scrollbar flex min-h-[44px] cursor-pointer items-center gap-2 overflow-x-auto px-1',
          className,
        )}
      >
        {players.map((player) => (
          <div
            key={player.id}
            className={clsx(
              'inline-flex min-h-[32px] shrink-0 items-center gap-1.5 rounded-full bg-white py-1 pe-2.5 ps-1 shadow-[var(--shadow-sm)]',
              !player.connected && 'opacity-60',
              player.id === meId && 'ring-1 ring-[var(--color-blue-500)]',
            )}
          >
            <Avatar
              id={player.avatar}
              name={player.name}
              size="xs"
              muted={!player.connected}
              decorative
            />
            <span className="max-w-[64px] truncate text-[12px] font-semibold text-[var(--color-navy)]">
              {player.name}
            </span>
            <span className="font-numeric text-[12px] font-bold tabular-nums text-[var(--color-blue-700)]">
              {player.cards}
            </span>
          </div>
        ))}
      </div>
    );
  }

  const ranks = rankMap(players);
  const final = variant === 'final';

  return (
    <div className={clsx('w-full', className)}>
      {!final && (
        <p className="mb-2 text-[12px] font-medium text-[var(--color-text-secondary)]">
          {he.scoreboard.subtitle(targetCards)}
        </p>
      )}
      <ul role="list" className="flex flex-col gap-1.5">
        {players.map((player) => {
          const rank = ranks.get(player.id) ?? 0;
          const winner = final && winnerIds.includes(player.id);
          return (
            <li
              key={player.id}
              aria-label={he.scoreboard.rowLabel(rank, player.name, player.cards, targetCards)}
              className={clsx(
                'oml-panel score-row flex min-h-[56px] items-center gap-3 px-2.5',
                winner
                  ? 'score-row--winner'
                  : player.id === meId
                    ? 'score-row--me'
                    : 'score-row--other',
                !player.connected && 'opacity-75',
              )}
            >
              <span
                className={clsx(
                  'score-rank flex h-9 w-9 shrink-0 items-center justify-center font-numeric text-[16px] font-black tabular-nums',
                  rank === 1 && 'score-rank--first',
                )}
                aria-label={he.scoreboard.rank(rank)}
              >
                {rank}
              </span>
              <Avatar
                id={player.avatar}
                name={player.name}
                size={final ? 'md' : 'sm'}
                muted={!player.connected}
                decorative
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate font-display text-[16px] font-extrabold text-[var(--color-navy)]">
                    {player.name}
                  </span>
                  {player.isHost && (
                    <Badge tone="neutral" size="sm" icon={<CrownIcon size={11} />}>
                      {he.common.host}
                    </Badge>
                  )}
                  {winner && (
                    <Badge tone="accent" size="sm">
                      {he.scoreboard.winner}
                    </Badge>
                  )}
                  {!player.connected && (
                    <Badge tone="danger" size="sm">
                      {he.common.disconnected}
                    </Badge>
                  )}
                </div>
                <div className="mt-1">
                  <PipBar cards={player.cards} target={targetCards} />
                </div>
              </div>
              <span className="font-numeric text-[14px] font-bold tabular-nums text-[var(--color-navy)]">
                {player.cards}/{targetCards}
              </span>
            </li>
          );
        })}
      </ul>
      {!final && phase === 'guessing' && (
        <p className="mt-3 text-[12px] leading-4 text-[var(--color-text-secondary)]">
          {he.scoreboard.note}
        </p>
      )}
    </div>
  );
}
