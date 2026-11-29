import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { he } from '@/i18n';
import type { GameStateView, Session } from '@/api/types';
import { topScorers } from '@/api/types';
import { joinNames } from '@/lib/format';
import { useGameStore } from '@/store/gameStore';
import { Avatar, Badge, Button, Card, CrownIcon, EmptyState, Logo, Sheet } from '@/components/ui';
import { Confetti, ScoreBoard } from '@/components/game';
import { ConnectionBanner } from '@/components/layout/ConnectionBanner';
import { LeaveSheet } from '@/components/layout/LeaveSheet';

export interface ResultsScreenProps {
  state: GameStateView;
  session: Session;
}

export function ResultsScreen({ state, session }: ResultsScreenProps) {
  const navigate = useNavigate();
  const busy = useGameStore((s) => s.busy);
  const connection = useGameStore((s) => s.connection);
  const restart = useGameStore((s) => s.restart);
  const leave = useGameStore((s) => s.leave);

  const [restartOpen, setRestartOpen] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [restarting, setRestarting] = useState(false);

  const isHost = state.hostId === session.playerId;
  const connected = connection === 'connected';

  const winners = useMemo(() => {
    const byId = state.players.filter((p) => state.winnerIds.includes(p.id));
    return byId.length > 0 ? byId : topScorers(state.players);
  }, [state.players, state.winnerIds]);

  const tie = winners.length > 1;
  const winnerNames = joinNames(winners.map((p) => p.name));

  const handleRestart = async () => {
    setRestarting(true);
    const ok = await restart();
    setRestarting(false);
    if (ok) setRestartOpen(false);
  };

  const handleHome = async () => {
    await leave();
    navigate('/');
  };

  if (winners.length === 0) {
    return (
      <div className="app-shell flex min-h-[100dvh] flex-col">
        <ConnectionBanner />
        <main className="flex flex-1 items-center px-4">
          <EmptyState
            title={he.results.emptyTitle}
            body={he.results.emptyBody}
            actionLabel={he.results.home}
            onAction={() => navigate('/')}
            className="w-full"
          />
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell flex min-h-[100dvh] flex-col">
      <ConnectionBanner />
      <Confetti active />

      <main className="flex flex-1 flex-col pb-[150px]">
        <section
          className="results-hero relative flex min-h-[280px] flex-col items-center justify-end overflow-hidden rounded-b-[32px] px-5 pb-12 pt-8 text-white"
          style={{ background: 'var(--gradient-night)' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'radial-gradient(circle, #ffffff 1.2px, transparent 1.2px)',
              backgroundSize: '16px 16px',
            }}
          />
          <Logo size={72} className="mb-2" inverse />
          <h1 className="text-balance text-center font-display text-[30px] font-black leading-tight">
            {tie ? he.results.tieTitle : he.results.title}
          </h1>

          <div className="mt-5 flex items-start justify-center gap-4">
            {winners.slice(0, 4).map((winner) => (
              <div key={winner.id} className="flex flex-col items-center gap-1.5">
                <span className="text-[var(--color-orange-300)]">
                  <CrownIcon size={26} />
                </span>
                <Avatar
                  id={winner.avatar}
                  name={winner.name}
                  size={tie ? 'lg' : 'xxl'}
                  ring="inverse"
                  decorative
                />
                <span className="max-w-[110px] truncate text-[15px] font-bold">{winner.name}</span>
                <Badge tone="accent" size="sm">
                  {he.results.cardsCount(winner.cards, state.targetCards)}
                </Badge>
              </div>
            ))}
          </div>

          <p className="mt-4 max-w-[34ch] text-center text-[13px] text-white/80">
            {tie
              ? he.results.tieLine(winnerNames, state.targetCards)
              : he.results.winnerLine(winners[0].name, state.targetCards)}
          </p>
        </section>

        <section className="-mt-6 flex-1 px-4">
          <Card variant="raised" padding="default">
            <h2 className="mb-3 font-display text-[19px] font-extrabold text-[var(--color-navy)]">
              {he.results.standings}
            </h2>
            <ScoreBoard
              players={state.players}
              targetCards={state.targetCards}
              winnerIds={winners.map((p) => p.id)}
              phase={state.phase}
              meId={session.playerId}
              variant="final"
            />
          </Card>

          {!isHost && (
            <p className="mt-4 flex items-center justify-center gap-2 text-center text-[13px] font-medium text-[var(--color-text-secondary)]">
              <span className="animate-dot h-2 w-2 rounded-full bg-[var(--color-orange-500)]" />
              {he.results.guestWaiting}
            </p>
          )}
        </section>
      </main>

      <div
        className="dock-fade fixed inset-x-0 bottom-0 mx-auto w-full max-w-[var(--app-max-width)] px-4 pt-3"
        style={{ zIndex: 'var(--z-dock)', paddingBottom: 'var(--safe-dock-padding)' }}
      >
        <div className="flex flex-col gap-2">
          {isHost ? (
            <>
              <Button
                variant="accent"
                size="lg"
                loading={restarting || busy === 'restart'}
                disabled={!connected}
                onClick={() => setRestartOpen(true)}
              >
                {restarting || busy === 'restart' ? he.results.restarting : he.results.playAgain}
              </Button>
              <Button
                variant="secondary"
                size="md"
                disabled={!connected}
                onClick={() => setLeaveOpen(true)}
              >
                {he.results.home}
              </Button>
            </>
          ) : (
            <Button
              variant="secondary"
              size="lg"
              disabled={!connected}
              onClick={() => setLeaveOpen(true)}
            >
              {he.results.home}
            </Button>
          )}
        </div>
      </div>

      <Sheet
        open={restartOpen}
        onClose={() => setRestartOpen(false)}
        title={he.results.restartTitle}
        variant="modal"
        footer={
          <div className="flex flex-col gap-2 pb-1">
            <Button
              variant="primary"
              size="lg"
              loading={restarting || busy === 'restart'}
              onClick={handleRestart}
            >
              {he.results.restartConfirm}
            </Button>
            <Button variant="ghost" size="md" onClick={() => setRestartOpen(false)}>
              {he.common.cancel}
            </Button>
          </div>
        }
      >
        <p className="text-[15px] leading-6 text-[var(--color-text-secondary)]">
          {he.results.restartBody}
        </p>
      </Sheet>

      <LeaveSheet
        open={leaveOpen}
        onClose={() => setLeaveOpen(false)}
        onLeave={handleHome}
        isHost={isHost}
        busy={busy === 'leave'}
      />
    </div>
  );
}
