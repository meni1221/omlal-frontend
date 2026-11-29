import { useEffect, useRef, useState } from 'react';
import { he } from '@/i18n/he';
import type { GameStateView, Session } from '@/api/types';
import { connectedPendingGuessers, readerOf } from '@/api/types';
import { useGameStore } from '@/store/gameStore';
import {
  Button,
  Card,
  LockIcon,
  Sheet,
} from '@/components/ui';
import { AppHeader } from '@/components/layout/AppHeader';
import { ConnectionBanner } from '@/components/layout/ConnectionBanner';
import { LeaveSheet } from '@/components/layout/LeaveSheet';
import { RulesSheet } from '@/components/layout/RulesSheet';
import {
  MiseryScale,
  ProgressDots,
  RevealOverlay,
  RoundTimer,
  ScenarioCard,
  ScoreBoard,
} from '@/components/game';
import { ResultsScreen } from './ResultsScreen';

export interface GameScreenProps {
  state: GameStateView;
  session: Session;
}

export function GameScreen({ state, session }: GameScreenProps) {
  const busy = useGameStore((s) => s.busy);
  const connection = useGameStore((s) => s.connection);
  const config = useGameStore((s) => s.config);
  const reveal = useGameStore((s) => s.reveal);
  const submitGuess = useGameStore((s) => s.submitGuess);
  const nextRound = useGameStore((s) => s.nextRound);
  const requestReveal = useGameStore((s) => s.requestReveal);
  const leave = useGameStore((s) => s.leave);

  const [guess, setGuess] = useState(50);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [scoreboardOpen, setScoreboardOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const requestedReveal = useRef<number | null>(null);

  const round = state.round;
  const roundIndex = round?.index ?? 0;
  const myGuess = round?.myGuess ?? null;
  const locked = myGuess !== null;
  const reader = readerOf(state);
  const isReader = reader?.id === session.playerId;
  const isHost = state.hostId === session.playerId;
  const connected = connection === 'connected';
  const pending = connectedPendingGuessers(state);
  const submitted = round?.submittedCount ?? 0;
  const total = round?.totalGuessers ?? state.players.filter((p) => p.connected).length;
  const card = round?.card ?? round?.revealedCard ?? null;
  const expired = Boolean(
    round?.deadlineAt && Date.parse(round.deadlineAt) <= Date.now() && !locked,
  );

  useEffect(() => {
    setGuess(round?.myGuess ?? 50);
  }, [roundIndex, round?.myGuess]);

  useEffect(() => {
    if (!round || state.phase !== 'guessing') return;
    const allIn = connectedPendingGuessers(state).length === 0;
    const timeUp = round.deadlineAt
      ? Date.parse(round.deadlineAt) <= Date.now()
      : false;
    if ((allIn || timeUp) && requestedReveal.current !== round.index) {
      requestedReveal.current = round.index;
      requestReveal();
    }
  }, [state, round, requestReveal]);

  if (state.phase === 'game_over') {
    return <ResultsScreen state={state} session={session} />;
  }

  const handleSubmit = async () => {
    if (locked) return;
    setSubmitting(true);
    await submitGuess(guess);
    setSubmitting(false);
  };

  const pendingCount = pending.filter((p) => p.id !== session.playerId).length;
  const waitingCopy =
    pending.length === 0
      ? he.game.allIn
      : expired
        ? he.game.timeUpRevealing
        : pendingCount === 1
          ? he.game.waitingForOne
          : he.game.waitingFor(pendingCount);

  const canSubmit =
    connected &&
    !locked &&
    !submitting &&
    !expired &&
    Boolean(card) &&
    Boolean(round?.deadlineAt);

  return (
    <div className="app-shell flex min-h-[100dvh] flex-col">
      <AppHeader
        title={he.game.round(roundIndex)}
        onBack={() => setLeaveOpen(true)}
        backLabel={he.a11y.leaveRoom}
        right={
          <>
            <RoundTimer
              deadlineAt={round?.deadlineAt ?? null}
              serverTime={state.serverTime}
              active={state.phase === 'guessing'}
              totalMs={config.roundSeconds * 1000}
              size="md"
              onExpire={() => {
                if (round && requestedReveal.current !== round.index) {
                  requestedReveal.current = round.index;
                  requestReveal();
                }
              }}
            />
            <button
              type="button"
              onClick={() => setRulesOpen(true)}
              aria-label={he.common.rules}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-secondary)]"
            >
              <span className="text-[14px] font-bold text-[var(--color-blue-700)]">?</span>
            </button>
          </>
        }
      />
      <ConnectionBanner />

      <main className="flex flex-1 flex-col gap-3 px-4 pb-[160px] pt-1">
        <div className="flex min-h-[44px] items-center justify-between gap-2">
          <ProgressDots submitted={submitted} total={total} />
          <button
            type="button"
            onClick={() => setScoreboardOpen(true)}
            className="min-h-[44px] rounded-full px-3 text-[13px] font-bold text-[var(--color-blue-700)]"
          >
            {he.game.scoreboardShort}
          </button>
        </div>

        {reader && (
          <p className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-text-secondary)]">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-orange-100)] text-[11px] font-bold text-[#8a4208]">
              {reader.name.charAt(0)}
            </span>
            {isReader ? he.game.readerIsMe : he.game.readerIs(reader.name)}
          </p>
        )}

        <ScenarioCard card={card} loading={!card} locked={locked} />

        <MiseryScale
          value={locked ? (myGuess as number) : guess}
          onChange={setGuess}
          locked={locked}
          disabled={!connected || submitting || !card}
          helperId="guess-helper"
        />

        {locked && (
          <Card variant="plain" padding="compact" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-success-soft)] text-[var(--color-success-700)]">
              <LockIcon size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-bold text-[var(--color-navy)]">{he.game.locked}</p>
              <p className="text-[12px] text-[var(--color-text-secondary)]">
                {he.game.lockedValue(myGuess as number)} · {waitingCopy}
              </p>
            </div>
          </Card>
        )}
      </main>

      <div
        className="dock-fade fixed inset-x-0 bottom-0 mx-auto w-full max-w-[var(--app-max-width)] px-4 pt-3"
        style={{ zIndex: 'var(--z-dock)', paddingBottom: 'var(--safe-dock-padding)' }}
      >
        {locked ? (
          <div className="flex min-h-[56px] items-center justify-center gap-2 rounded-[20px] bg-white px-4 shadow-[var(--shadow-sm)]">
            <span className="animate-dot h-2 w-2 rounded-full bg-[var(--color-success-500)]" />
            <span className="text-[14px] font-semibold text-[var(--color-text-secondary)]">
              {waitingCopy}
            </span>
          </div>
        ) : (
          <>
            <Button
              size="lg"
              loading={submitting || busy === 'guess'}
              disabled={!canSubmit}
              onClick={handleSubmit}
            >
              {expired
                ? he.game.timeUp
                : submitting || busy === 'guess'
                  ? he.game.submitting
                  : he.game.submit}
            </Button>
            {!connected && (
              <p className="mt-2 text-center text-[12px] font-medium text-[var(--color-text-secondary)]">
                {he.game.connectionLost}
              </p>
            )}
          </>
        )}
      </div>

      <Sheet
        open={scoreboardOpen}
        onClose={() => setScoreboardOpen(false)}
        title={he.scoreboard.title}
        variant="bottom"
        zIndex={state.phase === 'reveal' ? 'var(--z-toast)' : undefined}
      >
        <ScoreBoard
          players={state.players}
          targetCards={state.targetCards}
          winnerIds={state.winnerIds}
          phase={state.phase}
          meId={session.playerId}
          variant="sheet"
        />
      </Sheet>

      {state.phase === 'reveal' && (
        <RevealOverlay
          state={state}
          reveal={reveal}
          meId={session.playerId}
          busy={busy === 'next'}
          disabled={!connected}
          onNext={() => void nextRound()}
          onShowResults={() => undefined}
          onOpenScoreboard={() => setScoreboardOpen(true)}
        />
      )}

      <LeaveSheet
        open={leaveOpen}
        onClose={() => setLeaveOpen(false)}
        onLeave={async () => {
          await leave();
          setLeaveOpen(false);
        }}
        isHost={isHost}
        busy={busy === 'leave'}
      />
      <RulesSheet open={rulesOpen} onClose={() => setRulesOpen(false)} config={config} />
    </div>
  );
}
