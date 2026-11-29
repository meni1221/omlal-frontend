import { he } from '@/i18n';
import { CardBack } from '@/components/game/CardBack';

export interface DeckStackProps {
  roundIndex: number | undefined;
  hint: string;
}

export function DeckStack({ roundIndex, hint }: DeckStackProps) {
  return (
    <div className="game-table-center">
      <div
        key={roundIndex ?? 'idle'}
        className="card-back-stack"
        aria-label={he.table.deck}
      >
        <CardBack className="card-back--2" />
        <CardBack className="card-back--1" />
        <CardBack className="card-back--top" />
      </div>
      <span className="game-table-center-label">{hint}</span>
    </div>
  );
}
