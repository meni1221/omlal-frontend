import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { he } from '@/i18n';
import type { GameStateView, Session } from '@/api/types';
import { turnPlayerOf } from '@/api/types';
import { useGameStore } from '@/store/gameStore';
import { useSettingsStore } from '@/store/settingsStore';
import { sfx } from '@/lib/sfx';
import { music } from '@/lib/music';
import { SettingsSheet } from '@/components/layout/SettingsSheet';
import { Button, LockIcon, Sheet } from '@/components/ui';
import {
  CardIcon,
  ClockIcon,
  HelpIcon,
  MuteIcon,
  MusicIcon,
  PlayIcon,
  SettingsIcon,
  TargetIcon,
  TrophyIcon,
} from '@/components/ui/Icons';
import { AppHeader } from '@/components/layout/AppHeader';
import { ConnectionBanner } from '@/components/layout/ConnectionBanner';
import { LeaveSheet } from '@/components/layout/LeaveSheet';
import { RulesSheet } from '@/components/layout/RulesSheet';
import {
  GameTable,
  GuessHistory,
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
  const navigate = useNavigate();
  const busy = useGameStore((s) => s.busy);
  const connection = useGameStore((s) => s.connection);
  const config = useGameStore((s) => s.config);
  const reveal = useGameStore((s) => s.reveal);
  const submitGuess = useGameStore((s) => s.submitGuess);
  const nextRound = useGameStore((s) => s.nextRound);
  const requestReveal = useGameStore((s) => s.requestReveal);
  const leave = useGameStore((s) => s.leave);
  const musicEnabled = useSettingsStore((s) => s.musicEnabled);
  const setMusicEnabled = useSettingsStore((s) => s.setMusicEnabled);

  const [guess, setGuess] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const playedResult = useRef<number | null>(null);
  const playedDraw = useRef<number | null>(null);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [scoreboardOpen, setScoreboardOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const round = state.round;
  const roundIndex = round?.index ?? 0;
  const myGuess = round?.myGuess ?? null;
  const locked = myGuess !== null;
  const turnPlayer = turnPlayerOf(state);
  const isMyTurn = turnPlayer?.id === session.playerId;
  const isHost = state.hostId === session.playerId;
  const connected = connection === 'connected';
  const card = round?.card ?? round?.revealedCard ?? null;
  const rangeLow = turnPlayer?.rangeLow ?? 1;
  const rangeHigh = turnPlayer?.rangeHigh ?? 100;
  const expired = Boolean(
    round?.deadlineAt && Date.parse(round.deadlineAt) <= Date.now() && !locked,
  );

  useEffect(() => {
    setGuess(round?.myGuess ?? 50);
  }, [roundIndex, round?.myGuess, turnPlayer?.rangeLow]);

  // Sound cues: a card is pulled on each new turn; success/failure on reveal.
  useEffect(() => {
    if (!round) return;
    if (state.phase === 'guessing' && playedDraw.current !== round.index) {
      playedDraw.current = round.index;
      sfx.cardDraw();
    }
    const result = round.results?.[0];
    if (result && playedResult.current !== round.index) {
      playedResult.current = round.index;
      if (result.awarded > 0) {
        sfx.success();
        navigator.vibrate?.([10, 40, 12]);
      } else {
        sfx.failure();
        navigator.vibrate?.(18);
      }
    }
  }, [round, state.phase]);

  if (state.phase === 'game_over' && showResults) {
    return <ResultsScreen state={state} session={session} />;
  }

  const handleSubmit = async () => {
    if (locked || !isMyTurn) return;
    setSubmitting(true);
    await submitGuess(guess);
    setSubmitting(false);
  };

  const canSubmit = connected && isMyTurn && !locked && !submitting && !expired;
  const waitingCopy = isMyTurn
    ? locked
      ? he.game.locked
      : he.game.meterHint
    : he.game.readerIs(turnPlayer?.name ?? '');

  return (
    <div className="app-shell game-screen flex h-[100dvh] flex-col overflow-hidden">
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
              onExpire={() => requestReveal()}
            />
            <button
              type="button"
              onClick={() => setRulesOpen(true)}
              aria-label={he.common.rules}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-blue-700)]"
            >
              <HelpIcon size={20} />
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !musicEnabled;
                setMusicEnabled(next);
                if (next) void music.unlock();
              }}
              aria-label={musicEnabled ? he.settings.musicOn : he.settings.musicOff}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-blue-700)]"
            >
              {musicEnabled ? <MusicIcon size={18} /> : <MuteIcon size={18} />}
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={he.common.settings}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-blue-700)]"
            >
              <SettingsIcon size={19} />
            </button>
          </>
        }
      />
      <ConnectionBanner />

      <main className="flex min-h-0 flex-1 flex-col gap-2 px-3 pb-1">
        <div className="game-stage flex min-h-0 flex-1 flex-col gap-2 p-2">
          <div className="flex min-h-[36px] shrink-0 items-center justify-between gap-2">
            <ProgressDots
              submitted={round?.submittedCount ?? 0}
              total={round?.totalGuessers ?? 1}
            />
            <button
              type="button"
              onClick={() => setScoreboardOpen(true)}
              className="flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-[13px] font-bold text-[var(--color-blue-700)]"
            >
              <TrophyIcon size={15} />
              {he.game.scoreboardShort}
            </button>
          </div>

          <p className="flex shrink-0 items-center justify-center gap-1.5 text-[12px] font-bold text-[var(--color-navy)]">
            {isMyTurn ? he.game.readerIsMe : he.game.readerIs(turnPlayer?.name ?? '')}
          </p>

          <div className="game-table-column flex min-h-0 shrink-0 flex-col gap-2">
            <GameTable
              players={state.players}
              meId={session.playerId}
              round={round}
              phase={state.phase}
              targetCards={state.targetCards}
              className="shrink-0"
            />

            <div className="flex shrink-0 items-center justify-center gap-2">
              <span className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--color-text-secondary)]">
                <CardIcon size={14} className="text-[var(--color-orange-600)]" />
                {he.game.rangeTitle}
                <TargetIcon size={13} className="text-[var(--color-blue-700)]" />
              </span>
              {[rangeLow, rangeHigh].map((value, index) => (
                <span
                  key={index}
                  className="flex min-h-[34px] min-w-[54px] items-center justify-center rounded-[10px] border-2 border-[var(--color-orange-400)] bg-[var(--color-cream)] px-2 font-numeric text-[17px] font-black text-[var(--color-navy)] shadow-[var(--shadow-sm)]"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>

          <div className="game-play-column flex min-h-0 flex-1 flex-col gap-2">
            <ScenarioCard
              card={card}
              loading={!card}
              locked={locked || !isMyTurn}
              compact
            />

            <MiseryScale
              value={isMyTurn ? guess : 50}
              onChange={setGuess}
              min={1}
              max={100}
              rangeLow={rangeLow}
              rangeHigh={rangeHigh}
              history={state.history}
              players={state.players}
              locked={locked || !isMyTurn}
              disabled={!connected || submitting || !card}
              compact
              helper={he.game.rangeHint}
            />

            <GuessHistory
              history={state.history}
              players={state.players}
              meId={session.playerId}
              className="guess-history shrink-0"
            />
          </div>
        </div>
      </main>

      <div
        className="dock-fade fixed inset-x-0 bottom-0 mx-auto w-full max-w-[var(--app-max-width)] px-3 pt-2"
        style={{ zIndex: 'var(--z-dock)', paddingBottom: 'var(--safe-dock-padding)' }}
      >
        {isMyTurn && !locked ? (
          <Button
            size="lg"
            leadingIcon={<PlayIcon size={18} />}
            loading={submitting || busy === 'guess'}
            disabled={!canSubmit}
            onClick={handleSubmit}
          >
            {expired ? he.game.timeUp : he.game.submit}
          </Button>
        ) : (
          <div className="flex min-h-[52px] items-center justify-center gap-2 rounded-[20px] bg-white px-4 shadow-[var(--shadow-sm)]">
            {locked && (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-success-soft)] text-[var(--color-success-700)]">
                <LockIcon size={18} />
              </span>
            )}
            <ClockIcon size={17} className="text-[var(--color-blue-700)]" />
            <span className="text-[14px] font-semibold text-[var(--color-text-secondary)]">
              {waitingCopy}
            </span>
          </div>
        )}
      </div>

      <Sheet
        open={scoreboardOpen}
        onClose={() => setScoreboardOpen(false)}
        title={he.scoreboard.title}
        variant="bottom"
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

      {(state.phase === 'reveal' || (state.phase === 'game_over' && !showResults)) && (
        <RevealOverlay
          state={state}
          reveal={reveal}
          meId={session.playerId}
          busy={busy === 'next'}
          disabled={!connected}
          onNext={() => void nextRound()}
          onShowResults={() => setShowResults(true)}
          onOpenScoreboard={() => setScoreboardOpen(true)}
        />
      )}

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
      <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
