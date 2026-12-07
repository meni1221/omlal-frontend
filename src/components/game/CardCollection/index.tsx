import clsx from 'clsx';
import { he } from '@/i18n';
import type { PublicCard } from '@/api/types';
import { CardIcon, TargetIcon } from '@/components/ui/Icons';

export interface CardCollectionProps {
  values: number[];
  cards: PublicCard[];
  playerName: string;
  className?: string;
}

function excerpt(text: string, max = 58): string {
  const value = text.trim();
  return value.length > max ? `${value.slice(0, max)}…` : value;
}

/** Bigger table strip: card ratings plus the scenarios the player already guessed. */
export function CardCollection({
  values,
  cards,
  playerName,
  className,
}: CardCollectionProps) {
  return (
    <section
      className={clsx('card-collection', className)}
      aria-label={`${he.table.guessedCards} — ${playerName}`}
    >
      <div className="card-collection__row">
        <span className="card-collection__label">
          <CardIcon size={14} />
          {he.game.rangeTitle}
        </span>
        <div className="card-collection__values no-scrollbar">
          {values.length > 0 ? (
            values.map((value, index) => (
              <span key={`${value}-${index}`} dir="ltr" className="card-collection__value">
                {value}
              </span>
            ))
          ) : (
            <span className="card-collection__empty">{he.table.deckHint}</span>
          )}
        </div>
      </div>

      <div className="card-collection__row">
        <span className="card-collection__label">
          <TargetIcon size={14} />
          {he.table.guessedCards}
        </span>
        <div className="card-collection__texts no-scrollbar">
          {cards.length > 0 ? (
            cards.map((card) => (
              <span key={card.id} className="card-collection__text" title={card.text}>
                <span className="card-collection__category">{card.category}</span>
                <span className="card-collection__excerpt">{excerpt(card.text)}</span>
              </span>
            ))
          ) : (
            <span className="card-collection__empty">{he.table.deckHint}</span>
          )}
        </div>
      </div>
    </section>
  );
}
