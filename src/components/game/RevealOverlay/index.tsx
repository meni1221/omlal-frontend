import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { he } from '@/i18n';
import type { GameStateView, RevealPayload } from '@/api/types';
import { orderedResults } from '@/api/types';
import { joinNames, miseryBand } from '@/lib/format';
import { Avatar, Badge, Button, XIcon } from '@/components/ui';
import { ScenarioCard } from '@/components/game/ScenarioCard';
import { MiseryScale } from '@/components/game/MiseryScale';

export interface RevealOverlayProps {
  state: GameStateView;
  reveal: RevealPayload | null;
  meId: string | null;
  busy?: boolean;
  disabled?: boolean;
  onNext: () => void;
  onShowResults: () => void;
  onOpenScoreboard: () => void;
  onRetry?: () => void;
}

const OUTCOME_COPY = {
  perfect: he.reveal.perfect,
  close: he.reveal.close,
  miss: he.reveal.miss,
  timeout: he.reveal.timeout,
} as const;

const OUTCOME_TONE = {
  perfect: 'success',
  close: 'accent',
  miss: 'neutral',
  timeout: 'danger',
} as const;

export function RevealOverlay({
  state,
  reveal,
  meId,
  busy = false,
  disabled = false,
  onNext,
  onShowResults,
  onOpenScoreboard,
  onRetry,
}: RevealOverlayProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [skipped, setSkipped] = useState(false);
  const [shown, setShown] = useState(0);

  const card = reveal?.card ?? state.round?.revealedCard ?? null;
  const results = reveal?.results ?? state.round?.results ?? null;
  const misery = card?.misery ?? null;
  const turnPlayerId = state.round?.playerId ?? null;
  const playerMap = useMemo(
    () => new Map(state.players.map((p) => [p.id, p])),
    [state.players],
  );
  const ordered = useMemo(
    () => (results ? orderedResults(results, state.players) : []),
    [results, state.players],
  );
  const bonus = false; // turn-based rules removed the reader bonus
  const turnPlayer = turnPlayerId ? playerMap.get(turnPlayerId) : null;
  const gameOver = state.phase === 'game_over';

  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSkipped(true);
        return;
      }
      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const nodes = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.offsetParent !== null);
      if (nodes.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreRef.current?.focus?.();
    };
  }, []);

  useEffect(() => {
    if (misery === null) return;
    if (reduceMotion || skipped) {
      setShown(misery);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 700;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setShown(Math.round(misery * progress));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [misery, reduceMotion, skipped]);

  const band = miseryBand(misery ?? shown);

  if (!card || !results) {
    return createPortal(
      <div
        className="fixed inset-0 flex items-end justify-center bg-[rgba(20,33,61,0.55)] p-4 sm:items-center"
        style={{ zIndex: 'var(--z-reveal)' }}
        role="dialog"
        aria-modal="true"
        aria-label={he.reveal.error}
      >
        <div className="w-full max-w-[420px] rounded-[24px] bg-white p-6 text-center shadow-[var(--shadow-card)]">
          <h2 className="font-display text-[22px] font-extrabold text-[var(--color-navy)]">
            {he.reveal.error}
          </h2>
          <p className="mt-2 text-[14px] text-[var(--color-text-secondary)]">
            {he.reveal.errorBody}
          </p>
          <Button className="mt-5" variant="primary" onClick={onRetry}>
            {he.common.retry}
          </Button>
        </div>
      </div>,
      document.body,
    );
  }

  const delay = (index: number) => (skipped || reduceMotion ? 0 : 0.9 + index * 0.04);

  return createPortal(
    <div
      className="fixed inset-0 flex items-end justify-center bg-[rgba(20,33,61,0.55)] sm:items-center"
      style={{ zIndex: 'var(--z-reveal)' }}
      role="presentation"
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        initial={reduceMotion ? false : { y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="flex max-h-[100dvh] w-full max-w-[480px] flex-col overflow-hidden rounded-t-[28px] bg-[var(--color-bg)] shadow-[0_-20px_60px_-20px_rgba(20,33,61,0.6)] outline-none sm:rounded-[28px]"
      >
        <header className="flex items-center justify-between gap-2 bg-white px-5 pb-2 pt-4">
          <h2 id={titleId} className="font-display text-[22px] font-extrabold text-[var(--color-navy)]">
            {he.reveal.title}
          </h2>
          <div className="flex items-center gap-2">
            {turnPlayer && turnPlayer.id === meId && (
              <Badge tone="accent" size="sm">
                {he.reveal.yourTurn}
              </Badge>
            )}
            <button
              type="button"
              onClick={() => setSkipped(true)}
              className="min-h-[44px] rounded-full px-3 text-[14px] font-bold text-[var(--color-blue-700)]"
            >
              {he.common.skip}
            </button>
            <button
              type="button"
              onClick={() => setSkipped(true)}
              aria-label={he.common.close}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)]"
            >
              <XIcon size={20} />
            </button>
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-hidden px-4 pb-2">
          <div className="reveal-score rounded-[24px] bg-white px-4 py-5 text-center shadow-[var(--shadow-sm)]">
            <p className="font-numeric text-[64px] font-black leading-none tabular-nums text-[var(--color-navy)]">
              {shown}
            </p>
            <p className="mt-1 text-[16px] font-bold" style={{ color: band.color }}>
              {band.label}
            </p>
            <p className="mt-2 text-[13px] text-[var(--color-text-secondary)]">
              {he.reveal.scoreLine(card.misery)}
            </p>
            <p className="sr-only" role="status" aria-live="polite">
              {`${he.reveal.title}: ${card.misery}, ${band.label}`}
            </p>
          </div>

          <div className="reveal-card mt-3">
            <ScenarioCard card={card} compact revealed index={state.round?.index ?? 1} />
          </div>

          <div className="reveal-scale mt-3">
            <MiseryScale
              value={card.misery}
              reveal={{ misery: card.misery, results, players: state.players }}
              compact
              helper={he.reveal.results}
            />
          </div>

          <section className="mt-4" aria-labelledby={`${titleId}-results`}>
            <div className="mb-2 flex items-center justify-between">
              <h3
                id={`${titleId}-results`}
                className="font-display text-[18px] font-extrabold text-[var(--color-navy)]"
              >
                {he.reveal.results}
              </h3>
              {bonus && (
                <Badge tone="accent" size="sm">
                  {he.reveal.readerBonus}
                </Badge>
              )}
            </div>

            <ul role="list" className="flex flex-col gap-1.5">
              {ordered.map((result, index) => {
                const player = playerMap.get(result.playerId);
                return (
                  <motion.li
                    key={result.playerId}
                    initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: delay(index), duration: reduceMotion ? 0 : 0.24 }}
                    aria-label={`${player?.name ?? ''}, ניחוש ${result.value ?? '—'}, ${OUTCOME_COPY[result.outcome]}, ${result.awarded} קלפים`}
                    className="flex min-h-[56px] items-center gap-2.5 rounded-[16px] bg-white px-2.5 py-2 shadow-[var(--shadow-sm)]"
                  >
                    <Avatar
                      id={player?.avatar}
                      name={player?.name}
                      size="sm"
                      decorative
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-semibold text-[var(--color-navy)]">
                        {player?.name ?? '—'}
                      </p>
                      <p className="text-[12px] text-[var(--color-text-secondary)]">
                        {he.reveal.guessValue(result.value)}
                         <span className="mt-0.5 block text-[11px] font-semibold text-[var(--color-blue-700)]">
                           {he.reveal.cardsOnTable((player?.cardValues ?? []).join(' – '))}
                         </span>
                      </p>
                    </div>
                    <Badge tone={OUTCOME_TONE[result.outcome]} size="sm">
                      {OUTCOME_COPY[result.outcome]}
                    </Badge>
                  </motion.li>
                );
              })}
            </ul>

            {bonus && (
              <div className="mt-2 rounded-[16px] bg-[var(--color-surface-accent-soft)] px-3 py-2.5 text-[13px] font-semibold text-[#8a4208]">
                {he.reveal.readerBonus}
              </div>
            )}

            {gameOver && (
              <p className="mt-3 rounded-[16px] bg-[var(--color-blue-100)] px-3 py-2.5 text-center text-[13px] font-semibold text-[var(--color-blue-800)]">
                {joinNames(
                  state.players
                    .filter((p) => state.winnerIds.includes(p.id))
                    .map((p) => p.name),
                )}{' '}
                — {he.results.title}
              </p>
            )}
          </section>
        </div>

        <footer
          className="border-t border-[var(--color-border-subtle)] bg-white px-5 pt-3"
          style={{ paddingBottom: 'calc(12px + var(--safe-bottom))' }}
        >
          <div className="flex flex-col gap-2">
            <Button
              variant={gameOver ? 'primary' : 'accent'}
              size="lg"
              loading={busy}
              disabled={disabled}
              onClick={gameOver ? onShowResults : onNext}
            >
              {gameOver
                ? he.reveal.toResults
                : busy
                  ? he.reveal.nextLoading
                  : he.reveal.next}
            </Button>
            <Button
              variant="ghost"
              size="md"
              disabled={disabled}
              onClick={onOpenScoreboard}
              className="min-h-[44px]"
            >
              {he.reveal.toScoreboard}
            </Button>
          </div>
        </footer>
      </motion.div>
    </div>,
    document.body,
  );
}
