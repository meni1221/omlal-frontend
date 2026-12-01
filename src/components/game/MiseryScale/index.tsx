import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import clsx from 'clsx';
import { he } from '@/i18n';
import type { GuessResult, PlayerView, TurnRecord } from '@/api/types';
import { clamp, miseryBand } from '@/lib/format';
import { Avatar } from '@/components/ui';

export interface MiseryReveal {
  misery: number;
  results: GuessResult[];
  players: PlayerView[];
}

export interface MiseryScaleProps {
  value: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  locked?: boolean;
  reveal?: MiseryReveal | null;
  compact?: boolean;
  helper?: string;
  helperId?: string;
  className?: string;
  testId?: string;
  min?: number;
  max?: number;
  /** The player's collected cards, shown as position markers on the scale. */
  markerValues?: number[];
  /** Every revealed turn, drawn as persistent tokens on the scale. */
  history?: TurnRecord[];
  players?: PlayerView[];
}

const HISTORY_COLORS = [
  '#1746C8',
  '#F58220',
  '#1FA971',
  '#7C4DFF',
  '#E5484D',
  '#0E3FA6',
  '#D97706',
  '#DB2777',
];

const OUTCOME_RING: Record<GuessResult['outcome'], string> = {
  perfect: 'var(--color-success-500)',
  close: 'var(--color-orange-500)',
  miss: 'var(--color-navy-300, #a3afc7)',
  timeout: 'rgba(163,175,199,0.45)',
};

function percentOf(value: number, min: number, max: number): number {
  return ((Math.max(min, Math.min(max, value)) - min) / Math.max(1, max - min)) * 100;
}

export function MiseryScale({
  value,
  onChange,
  disabled = false,
  locked = false,
  reveal = null,
  compact = false,
  helper = he.game.helper,
  helperId,
  className,
  testId,
  min = 1,
  max = 100,
  markerValues,
  history,
  players,
}: MiseryScaleProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const interactive = !disabled && !locked && !reveal;
  const clampValue = useCallback(
    (next: number) => Math.max(min, Math.min(max, Math.round(next))),
    [min, max],
  );
  const results = reveal?.results ?? null;
  const displayValue = reveal ? reveal.misery : clampValue(value);
  const band = miseryBand(displayValue);
  const pct = percentOf(displayValue, min, max);
  const bubblePct = clamp(pct, 9, 91);

  const commit = useCallback(
    (next: number) => {
      if (!interactive) return;
      onChange?.(clampValue(next));
    },
    [interactive, onChange, clampValue],
  );

  const valueFromClientX = useCallback((clientX: number) => {
    const track = trackRef.current;
    if (!track) return 50;
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return 50;
    const ratio = 1 - (clientX - rect.left) / rect.width; // RTL: 1 at the right edge
    return clampValue(min + ratio * (max - min));
  }, [clampValue, min, max]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    commit(valueFromClientX(event.clientX));
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || !interactive) return;
    commit(valueFromClientX(event.clientX));
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!interactive) return;
    let next: number | null = null;
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowUp':
        next = displayValue + 1;
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        next = displayValue - 1;
        break;
      case 'PageUp':
        next = displayValue + 10;
        break;
      case 'PageDown':
        next = displayValue - 10;
        break;
      case 'Home':
        next = min;
        break;
      case 'End':
        next = max;
        break;
      default:
        return;
    }
    event.preventDefault();
    commit(next);
  };

  const guessMarkers = useMemo(() => {
    if (!reveal) return [];
    const players = new Map(reveal.players.map((p) => [p.id, p]));
    const lanes = new Map<number, number>();
    return reveal.results
      .filter((r) => r.value !== null)
      .map((result) => {
        const bucket = Math.round(result.value as number);
        const lane = lanes.get(bucket) ?? 0;
        lanes.set(bucket, lane + 1);
        return {
          result,
          player: players.get(result.playerId) ?? null,
          lane: lane % 3,
        };
      });
  }, [reveal]);

  const playerRanges = useMemo(() => {
    if (!players) return [];
    return players.flatMap((player, playerIndex) =>
      player.cardValues.slice(-6).map((value, index) => ({
        key: `${player.id}-${index}`,
        value,
        color: HISTORY_COLORS[playerIndex % HISTORY_COLORS.length] ?? '#1746C8',
        avatar: player.avatar,
        first: index === 0,
        name: player.name,
      })),
    );
  }, [players]);

  const historyTokens = useMemo(() => {
    if (!history || !players) return [];
    const lanes = new Map<number, number>();
    return history
      .slice(-18)
      .map((entry) => {
        const value = entry.result.value;
        if (value === null) return null;
        const lane = lanes.get(value) ?? 0;
        lanes.set(value, lane + 1);
        const playerIndex = players.findIndex((p) => p.id === entry.result.playerId);
        return {
          value,
          lane: lane % 3,
          color: HISTORY_COLORS[playerIndex % HISTORY_COLORS.length] ?? '#1746C8',
        };
      })
      .filter((token): token is { value: number; lane: number; color: string } => token !== null);
  }, [history, players]);

  return (
    <div
      className={clsx(
        'misery-scale oml-panel p-4',
        disabled && 'opacity-45',
        className,
      )}
      data-testid={testId}
    >
      <div className="mb-1 flex items-center justify-between gap-2">
        <p className="font-display text-[19px] font-extrabold text-[var(--color-navy)]">
          {he.game.prompt}
        </p>
        <span
          className="text-[14px] font-bold"
          style={{ color: band.color }}
        >
          {band.label}
        </span>
      </div>

      <div className={clsx('relative', compact ? 'pb-6 pt-11' : 'pb-7 pt-12')}>
        {/* Value bubble */}
        <div
          className="pointer-events-none absolute top-0 flex -translate-x-1/2 flex-col items-center"
          style={{
            insetInlineStart: `${bubblePct}%`,
            transform: 'translateX(50%)',
          }}
          aria-hidden="true"
        >
          <span
            className="misery-bubble flex min-w-[58px] items-center justify-center px-2 py-1 font-numeric text-[22px] font-black tabular-nums"
            style={{ color: band.color, borderColor: band.color }}
          >
            {displayValue}
          </span>
          <span
            className="mt-0.5 h-2 w-2 rotate-45 border-b border-e bg-white"
            style={{ borderColor: band.color }}
          />
        </div>

        <div
          ref={trackRef}
          role={reveal ? undefined : 'slider'}
          tabIndex={reveal ? undefined : interactive ? 0 : -1}
          aria-label={he.a11y.guessSlider}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={reveal ? undefined : displayValue}
          aria-valuetext={`${displayValue}, ${band.label}`}
          aria-disabled={!interactive || undefined}
          aria-describedby={helperId}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
          className={clsx(
            'misery-track relative touch-none',
            interactive ? 'cursor-pointer' : 'cursor-default',
            'focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]',
            locked && 'saturate-[.55]',
          )}
        >
          {/* Guess markers (reveal only) */}
          {reveal && (
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {guessMarkers.map(({ result, player, lane }, index) => {
                const left = percentOf(result.value as number, min, max);
                return (
                  <span
                    key={`${result.playerId}-${index}`}
                    className="absolute flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-[var(--shadow-sm)]"
                    style={{
                      insetInlineStart: `${left}%`,
                      bottom: `calc(100% + ${6 + lane * 15}px)`,
                      transform: 'translateX(50%)',
                      border: `3px solid ${OUTCOME_RING[result.outcome]}`,
                      opacity: result.outcome === 'timeout' ? 0.45 : 1,
                    }}
                  >
                    {player ? (
                      <Avatar id={player.avatar} name={player.name} size="xs" decorative />
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-[var(--color-navy)]" />
                    )}
                  </span>
                );
              })}

              {/* True misery flag */}
              <span
                className="absolute flex flex-col items-center"
                style={{
                  insetInlineStart: `${pct}%`,
                  bottom: 'calc(100% + 44px)',
                  transform: 'translateX(50%)',
                }}
              >
                <span
                  className="misery-flag flex h-9 min-w-9 items-center justify-center px-1.5 font-numeric text-[15px] font-black"
                  style={{ background: 'var(--color-navy)' }}
                >
                  {reveal.misery}
                </span>
                <span className="h-3 w-0.5 bg-[var(--color-navy)]" />
              </span>
            </div>
          )}

          {/* Each player's own card values are shown on the scale in their colour. */}
          {!reveal && playerRanges.length > 0 && (
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {playerRanges.map((marker) => (
                <span
                  key={marker.key}
                  className={clsx(
                    'player-range-marker',
                    marker.first && 'player-range-marker--first',
                  )}
                  style={{
                    insetInlineStart: `${percentOf(marker.value, min, max)}%`,
                    borderColor: marker.color,
                  }}
                >
                  {marker.first && (
                    <Avatar id={marker.avatar} name={marker.name} size="xs" decorative />
                  )}
                </span>
              ))}
            </div>
          )}

          {/* Every previously guessed card stays on the scale as a token. */}
          {!reveal && historyTokens.length > 0 && (
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {historyTokens.map((token, index) => (
                <span
                  key={`${token.value}-${index}`}
                  className="history-token"
                  style={{
                    insetInlineStart: `${percentOf(token.value, min, max)}%`,
                    bottom: `calc(100% + ${5 + token.lane * 11}px)`,
                    borderColor: token.color,
                  }}
                />
              ))}
            </div>
          )}

          {/* Collected cards are position markers, not walls. */}
          {!reveal && (markerValues?.length ?? 0) > 0 && (
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {markerValues!.map((value, index) => (
                <span
                  key={`${value}-${index}`}
                  className={clsx(
                    'scale-range-marker',
                    index % 2 === 1 && 'scale-range-marker--high',
                  )}
                  style={{ insetInlineStart: `${percentOf(value, min, max)}%` }}
                />
              ))}
            </div>
          )}

          {/* Thumb */}
          <span
            className={clsx(
              'misery-thumb pointer-events-none absolute top-1/2 flex items-center justify-center',
              dragging && 'scale-105',
            )}
            style={{
              insetInlineStart: `${pct}%`,
              transform: 'translate(50%, -50%)',
              transition: dragging ? 'none' : 'inset-inline-start 180ms var(--ease-spring)',
            }}
            aria-hidden="true"
          >
            <span className="misery-thumb__inner" />
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between font-numeric text-[12px] font-semibold text-[var(--color-text-secondary)]">
          {/* Logical start = right in RTL, left in LTR — matches the scale thumb. */}
          <span className="flex flex-col items-center leading-tight">
            <span>{min}</span>
            <span className="text-[11px] font-bold text-[var(--color-success-700)]">
              {he.game.scaleLow}
            </span>
          </span>
          <span className="flex flex-col items-center leading-tight">
            <span>{max}</span>
            <span className="text-[11px] font-bold text-[var(--color-danger-700)]">
              {he.game.scaleHigh}
            </span>
          </span>
        </div>
      </div>

      <div className="mt-1 flex items-center gap-3">
        <p id={helperId} className="flex-1 text-[12px] leading-4 text-[var(--color-text-secondary)]">
          {locked ? he.game.locked : helper}
        </p>
        {!reveal && (
          <label className="flex items-center gap-1.5">
            <span className="sr-only">{he.game.exactGuess}</span>
            <input
              type="number"
              inputMode="numeric"
              min={min}
              max={max}
              value={displayValue}
              disabled={!interactive}
              onChange={(event) => {
                const parsed = Number(event.target.value);
                if (Number.isFinite(parsed)) commit(parsed);
              }}
              className="h-11 w-[72px] rounded-[12px] border border-[var(--color-border-input)] bg-white text-center font-numeric text-[16px] font-bold tabular-nums text-[var(--color-navy)] focus:border-[var(--color-blue-700)] focus:outline-none focus:shadow-[var(--shadow-focus)] disabled:opacity-60"
            />
          </label>
        )}
      </div>

      <div className="misery-footer" aria-hidden={!reveal}>
        {reveal ? (
          <span
            className={clsx(
              'misery-verdict',
              results?.some((result) => result.awarded > 0)
                ? 'misery-verdict--win'
                : 'misery-verdict--miss',
            )}
          >
            {he.reveal.results}
            <span className="ms-1.5">
              {results?.some((result) => result.awarded > 0) ? '✓' : '✕'}
            </span>
          </span>
        ) : (
          <span className="misery-hint">{he.game.meterHint}</span>
        )}
      </div>
    </div>
  );
}
