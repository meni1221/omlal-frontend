import { he } from '@/i18n';
import type { PlayerView, TurnRecord } from '@/api/types';
import { CardBack } from './CardBack';

export interface GuessHistoryProps {
  history: TurnRecord[];
  players: PlayerView[];
  meId: string;
  className?: string;
}

/**
 * Every guessed card stays on screen: a small logo-backed card with the number
 * that was placed on the scale and whose turn it was.
 */
export function GuessHistory({ history, players, meId, className }: GuessHistoryProps) {
  const entries = history.slice(-6);
  if (entries.length === 0) return null;

  return (
    <div className={className} aria-label={he.table.guessedCards}>
      <div className="mb-1 flex items-center justify-between px-1">
        <span className="text-[10px] font-bold text-[var(--color-text-secondary)]">
          {he.table.guessedCards}
        </span>
        <span dir="ltr" className="font-numeric text-[10px] font-bold text-[var(--color-blue-700)]">
          {history.length}
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {entries.map((entry) => {
          const player = players.find((p) => p.id === entry.result.playerId);
          const mine = entry.result.playerId === meId;
          return (
            <div
              key={entry.index}
              className="relative h-[44px] w-[32px] shrink-0"
              title={`${player?.name ?? ''} — ${he.reveal.guessValue(entry.result.value)}`}
            >
              <CardBack className="!rounded-[6px] !border" />
              <span
                dir="ltr"
                className="absolute inset-x-0 bottom-0 rounded-b-[5px] bg-white/95 py-0.5 text-center font-numeric text-[11px] font-black text-[var(--color-navy)]"
              >
                {entry.result.value ?? '—'}
              </span>
              {mine && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -end-1 h-2.5 w-2.5 rounded-full border border-white bg-[var(--color-orange-500)]"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
