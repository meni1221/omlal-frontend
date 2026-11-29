import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { he } from '@/i18n';
import type { GameStateView, Session } from '@/api/types';
import { useGameStore } from '@/store/gameStore';
import { copyText, shareUrl } from '@/lib/clipboard';
import { toast } from '@/store/toastStore';
import {
  AssetIcon,
  Badge,
  Button,
  Card,
  CopyIcon,
  EmptySlot,
  LinkIcon,
  PlayerChip,
  UsersIcon,
} from '@/components/ui';
import { PlayIcon, PlusIcon, RobotIcon, TrashIcon } from '@/components/ui/Icons';
import { AppHeader } from '@/components/layout/AppHeader';
import { ConnectionBanner } from '@/components/layout/ConnectionBanner';
import { LeaveSheet } from '@/components/layout/LeaveSheet';
import { RulesSheet } from '@/components/layout/RulesSheet';

export interface LobbyScreenProps {
  state: GameStateView;
  session: Session;
}

export function LobbyScreen({ state, session }: LobbyScreenProps) {
  const navigate = useNavigate();
  const busy = useGameStore((s) => s.busy);
  const connection = useGameStore((s) => s.connection);
  const config = useGameStore((s) => s.config);
  const startGame = useGameStore((s) => s.startGame);
  const addBots = useGameStore((s) => s.addBots);
  const removeBot = useGameStore((s) => s.removeBot);
  const leave = useGameStore((s) => s.leave);

  const [leaveOpen, setLeaveOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [starting, setStarting] = useState(false);
  const [botBusy, setBotBusy] = useState(false);

  const isHost = state.hostId === session.playerId;
  const connected = connection === 'connected';
  const players = state.players;
  const canStart = players.length >= config.minPlayers && connected && !busy;
  const emptySlots = Math.max(0, config.maxPlayers - players.length);
  const full = players.length >= config.maxPlayers;

  const handleCopy = async () => {
    const ok = await copyText(state.roomCode);
    if (ok) toast.success(he.lobby.codeCopied);
    else toast.error(he.lobby.copyFailed);
  };

  const handleShare = async () => {
    const url = shareUrl(state.roomCode);
    const data = {
      title: he.lobby.shareTitle,
      text: he.lobby.shareText(state.roomCode),
      url,
    };
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    const ok = await copyText(url);
    if (ok) toast.success(he.lobby.linkCopied);
    else toast.error(he.lobby.copyFailed);
  };

  const bots = players.filter((player) => player.isBot);
  const handleAddBot = async () => {
    setBotBusy(true);
    await addBots(1);
    setBotBusy(false);
  };

  const handleRemoveBot = async (botId?: string) => {
    const target = botId ?? bots[0]?.id;
    if (!target) return;
    setBotBusy(true);
    await removeBot(target);
    setBotBusy(false);
  };

  const handleStart = async () => {
    setStarting(true);
    await startGame();
    setStarting(false);
  };

  return (
    <div className="app-shell flex min-h-[100dvh] flex-col">
      <AppHeader
        title={
          <span className="flex items-center gap-2">
            <span>{he.common.players}</span>
            <span
              dir="ltr"
              className="rounded-full bg-[var(--color-blue-100)] px-2 py-0.5 font-numeric text-[13px] font-bold tracking-[0.08em] text-[var(--color-blue-800)]"
            >
              {state.roomCode}
            </span>
          </span>
        }
        onBack={() => setLeaveOpen(true)}
        backLabel={he.a11y.leaveRoom}
        right={
          <button
            type="button"
            onClick={() => setRulesOpen(true)}
            aria-label={he.common.rules}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-blue-700)]"
          >
            <AssetIcon name="Help" size={22} tone="orange" />
          </button>
        }
      />
      <ConnectionBanner />

      <main className="flex flex-1 flex-col gap-4 px-4 pb-[150px] pt-2">
        <div className="room-ticket">
          <div className="mb-2 flex items-center justify-center gap-2">
            <span className="text-[13px] font-extrabold text-[var(--color-navy)]">
              {he.lobby.roomCode}
            </span>
            <Badge tone="brand" size="sm">5</Badge>
          </div>

          <div
            dir="ltr"
            aria-label={`קוד חדר: ${Array.from(state.roomCode).join(' ')}`}
            className="flex items-center justify-center gap-1.5"
          >
            {Array.from(state.roomCode).map((letter, index) => (
              <span key={index} className="room-code-cell font-numeric">
                {letter}
              </span>
            ))}
          </div>

          <div className="room-ticket-divider" aria-hidden="true" />

          <div className="flex gap-2">
            <Button
              variant="accent"
              size="sm"
              onClick={handleCopy}
              leadingIcon={<AssetIcon name="Document" size={20} tone="orange" />}
            >
              {he.lobby.copyCode}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleShare}
              leadingIcon={<AssetIcon name="Share" size={20} />}
            >
              {he.lobby.share}
            </Button>
          </div>
        </div>

        <section>
          <div className="mb-2 flex items-center justify-between">
            <h1 className="font-display text-[19px] font-extrabold text-[var(--color-navy)]">
              {he.lobby.whoIsHere}
            </h1>
            <Badge tone={full ? 'accent' : 'neutral'} size="sm">
              {full ? he.lobby.full : he.lobby.playersCount(players.length, config.maxPlayers)}
            </Badge>
          </div>

          <ul role="list" className="grid grid-cols-3 gap-2">
            {players.map((player) => (
              <li key={player.id} className="flex justify-center">
                <PlayerChip
                  player={player}
                  isMe={player.id === session.playerId}
                  variant="compact"
                />
              </li>
            ))}
            {!full &&
              Array.from({ length: emptySlots }).map((_, index) => (
                <li key={`empty-${index}`} className="home-compact-hide">
                  <EmptySlot />
                </li>
              ))}
          </ul>

          {players.length === 1 && isHost && (
            <Card variant="plain" padding="compact" className="mt-3 flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-blue-100)] text-[var(--color-blue-700)]">
                <UsersIcon size={22} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-bold text-[var(--color-navy)]">{he.lobby.nobody}</p>
                <p className="text-[12px] text-[var(--color-text-secondary)]">
                  {he.lobby.nobodyBody}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={he.a11y.copyCode}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-blue-700)] text-white"
              >
                <CopyIcon size={18} />
              </button>
            </Card>
          )}

          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-[var(--color-text-secondary)]">
            <LinkIcon size={14} />
            {he.lobby.explainer(config.minPlayers, config.maxPlayers)}
          </p>
        </section>

        {isHost && (
          <Card variant="plain" padding="compact">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-[14px] font-bold text-[var(--color-navy)]">
                  <RobotIcon size={16} className="text-[var(--color-blue-700)]" />
                  {he.bots.title}
                </p>
                <p className="mt-0.5 text-[12px] leading-snug text-[var(--color-text-secondary)]">
                  {he.bots.hint}
                </p>
              </div>
              <Badge tone={bots.length > 0 ? 'accent' : 'neutral'} size="sm">
                {bots.length > 0 ? he.bots.count(bots.length) : he.bots.none}
              </Badge>
            </div>
            <div className="mt-3 flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                leadingIcon={<PlusIcon size={15} />}
                loading={botBusy}
                disabled={!connected || full || botBusy}
                onClick={() => void handleAddBot()}
              >
                {he.bots.add}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                leadingIcon={<TrashIcon size={14} />}
                disabled={!connected || bots.length === 0 || botBusy}
                onClick={() => void handleRemoveBot()}
              >
                {he.bots.remove}
              </Button>
            </div>
            {bots.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {bots.map((bot) => (
                  <button
                    key={bot.id}
                    type="button"
                    disabled={botBusy}
                    onClick={() => void handleRemoveBot(bot.id)}
                    aria-label={he.bots.removeOne(bot.name)}
                    className="min-h-[36px] rounded-full bg-[var(--color-blue-100)] px-3 text-[12px] font-bold text-[var(--color-blue-800)] transition active:scale-95 disabled:opacity-50"
                  >
                    {bot.name} ×
                  </button>
                ))}
              </div>
            )}
          </Card>
        )}
      </main>

      <div
        className="dock-fade fixed inset-x-0 bottom-0 mx-auto w-full max-w-[var(--app-max-width)] px-4 pt-3"
        style={{
          zIndex: 'var(--z-dock)',
          paddingBottom: 'var(--safe-dock-padding)',
        }}
      >
        {isHost ? (
          <>
            <Button
              size="lg"
              leadingIcon={<PlayIcon size={18} />}
              loading={starting || busy === 'start'}
              disabled={!canStart}
              onClick={handleStart}
            >
              {starting || busy === 'start' ? he.lobby.starting : he.lobby.start}
            </Button>
            {!canStart && (
              <p className="mt-2 text-center text-[12px] font-medium text-[var(--color-text-secondary)]">
                {!connected ? he.connection.retrying : he.lobby.startHint(config.minPlayers)}
              </p>
            )}
          </>
        ) : (
          <div className="flex min-h-[56px] items-center justify-center gap-2 rounded-[20px] bg-white px-4 shadow-[var(--shadow-sm)]">
            <span className="animate-dot h-2 w-2 rounded-full bg-[var(--color-orange-500)]" />
            <span className="animate-dot h-2 w-2 rounded-full bg-[var(--color-orange-500)] [animation-delay:120ms]" />
            <span className="animate-dot h-2 w-2 rounded-full bg-[var(--color-orange-500)] [animation-delay:240ms]" />
            <span className="ms-1 text-[14px] font-semibold text-[var(--color-text-secondary)]">
              {he.lobby.waitingHost}
            </span>
          </div>
        )}
      </div>

      <LeaveSheet
        open={leaveOpen}
        onClose={() => setLeaveOpen(false)}
        onLeave={async () => {
          await leave();
          setLeaveOpen(false);
          navigate('/');
        }}
        isHost={isHost}
        busy={busy === 'leave'}
      />
      <RulesSheet open={rulesOpen} onClose={() => setRulesOpen(false)} config={config} />
    </div>
  );
}
