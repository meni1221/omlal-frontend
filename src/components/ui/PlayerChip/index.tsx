import clsx from 'clsx';
import { he } from '@/i18n';
import type { PlayerView } from '@/api/types';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { CheckIcon, CrownIcon, PlusIcon } from '@/components/ui/Icons';

export interface PlayerChipProps {
  player: PlayerView;
  isMe?: boolean;
  variant?: 'tile' | 'row' | 'compact';
  className?: string;
}

export function PlayerChip({ player, isMe = false, variant = 'tile', className }: PlayerChipProps) {
  const roleLabel = player.isBot
    ? he.bots.badge
    : player.isHost
      ? he.common.host
      : player.connected
        ? he.common.connected
        : he.common.disconnected;

  if (variant === 'compact') {
    return (
      <div
        className={clsx(
          'inline-flex min-h-[32px] items-center gap-1.5 rounded-full bg-white py-1 pe-2.5 ps-1 shadow-[var(--shadow-sm)]',
          !player.connected && 'opacity-70',
          className,
        )}
        aria-label={`${player.name}, ${player.cards} ${he.common.cards}`}
      >
        <Avatar id={player.avatar} name={player.name} size="xs" muted={!player.connected} decorative />
        <span className="max-w-[72px] truncate text-[12px] font-semibold text-[var(--color-navy)]">
          {player.name}
        </span>
        <span className="font-numeric text-[12px] font-bold text-[var(--color-blue-700)] tabular-nums">
          {player.cards}
        </span>
      </div>
    );
  }

  if (variant === 'row') {
    return (
      <div
        className={clsx('flex min-h-[56px] items-center gap-3', className)}
        aria-label={he.a11y.playerTile(player.name, roleLabel)}
      >
        <Avatar
          id={player.avatar}
          name={player.name}
          size="md"
          muted={!player.connected}
          ring={isMe ? 'me' : player.isReader ? 'reader' : 'none'}
          decorative
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-[15px] font-semibold text-[var(--color-navy)]">
              {player.name}
            </span>
            {isMe && <Badge tone="brand" size="sm">{he.common.you}</Badge>}
            {player.isBot && <Badge tone="neutral" size="sm">{he.bots.badge}</Badge>}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-1">
            {player.isHost && (
              <Badge tone="neutral" size="sm" icon={<CrownIcon size={12} />}>
                {he.common.host}
              </Badge>
            )}
            {player.isReader && (
              <Badge tone="accent" size="sm">
                {he.common.reader}
              </Badge>
            )}
            {!player.connected && (
              <Badge tone="danger" size="sm">
                {he.common.disconnected}
              </Badge>
            )}
          </div>
        </div>
        <span className="font-numeric text-[16px] font-bold tabular-nums text-[var(--color-navy)]">
          {player.cards}
        </span>
      </div>
    );
  }

  return (
    <div
      className={clsx(
        'relative flex min-h-[116px] flex-col items-center justify-center gap-2 rounded-[20px] border bg-white px-2 py-3 text-center shadow-[var(--shadow-sm)]',
        isMe ? 'border-[var(--color-blue-500)] ring-2 ring-[var(--color-blue-500)]' : 'border-[var(--color-border-subtle)]',
        !player.connected && 'opacity-80',
        className,
      )}
      aria-label={he.a11y.playerTile(player.name, roleLabel)}
    >
      <div className="relative">
        <Avatar
          id={player.avatar}
          name={player.name}
          size="lg"
          muted={!player.connected}
          ring={player.isReader ? 'reader' : 'none'}
          decorative
        />
        {player.hasGuessed && (
          <span className="absolute -bottom-0.5 end-0 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-success-500)] text-white ring-2 ring-white">
            <CheckIcon size={12} />
          </span>
        )}
      </div>
      <span className="w-full truncate text-[15px] font-semibold text-[var(--color-navy)]">
        {player.name}
      </span>
      <div className="flex flex-wrap items-center justify-center gap-1">
        {isMe && (
          <Badge tone="brand" size="sm">
            {he.common.you}
          </Badge>
        )}
        {player.isBot && (
          <Badge tone="neutral" size="sm">
            {he.bots.badge}
          </Badge>
        )}
        {player.isHost && (
          <Badge tone="neutral" size="sm" icon={<CrownIcon size={11} />}>
            {he.common.host}
          </Badge>
        )}
        {player.isReader && (
          <Badge tone="accent" size="sm">
            {he.common.reader}
          </Badge>
        )}
        {!player.connected && (
          <Badge tone="danger" size="sm">
            {he.common.disconnected}
          </Badge>
        )}
      </div>
    </div>
  );
}

export function EmptySlot({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        'flex min-h-[116px] flex-col items-center justify-center gap-2 rounded-[20px] border-[1.5px] border-dashed border-[var(--color-border-input)] bg-[var(--color-surface-muted)] px-2 text-center',
        className,
      )}
      aria-hidden="true"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--color-text-secondary)]">
        <PlusIcon size={20} />
      </span>
      <span className="text-[13px] font-medium text-[var(--color-text-secondary)]">
        {he.lobby.emptySlot}
      </span>
    </div>
  );
}
