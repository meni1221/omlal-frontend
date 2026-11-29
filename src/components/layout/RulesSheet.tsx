import { he } from '@/i18n/he';
import type { AppConfig } from '@/api/types';
import { Button, Sheet } from '@/components/ui';

export interface RulesSheetProps {
  open: boolean;
  onClose: () => void;
  config: AppConfig;
}

export function RulesSheet({ open, onClose, config }: RulesSheetProps) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={he.rules.title}
      variant="full"
      footer={
        <Button variant="primary" size="lg" onClick={onClose}>
          {he.rules.gotIt}
        </Button>
      }
    >
      <div className="space-y-5 pb-2 text-[15px] leading-6 text-[var(--color-text-primary)]">
        <div className="flex justify-center gap-2 py-2" aria-hidden="true">
          <span className="h-16 w-12 -rotate-6 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-blue-100)]" />
          <span className="h-16 w-12 rotate-3 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-orange-100)]" />
          <span className="h-16 w-12 -rotate-2 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-cream)]" />
        </div>

        <section>
          <h3 className="font-display text-[19px] font-extrabold text-[var(--color-navy)]">
            {he.rules.goalTitle}
          </h3>
          <p className="mt-1">{he.rules.goal(config.targetCards)}</p>
        </section>

        <section>
          <h3 className="font-display text-[19px] font-extrabold text-[var(--color-navy)]">
            {he.rules.roundTitle}
          </h3>
          <p className="mt-1">{he.rules.round(config.roundSeconds)}</p>
        </section>

        <section>
          <h3 className="font-display text-[19px] font-extrabold text-[var(--color-navy)]">
            {he.rules.scoreTitle}
          </h3>
          <table className="mt-2 w-full border-collapse overflow-hidden rounded-[12px] text-center text-[14px]">
            <caption className="sr-only">{he.rules.scoreTableCaption}</caption>
            <thead>
              <tr className="bg-[var(--color-blue-100)] text-[var(--color-blue-800)]">
                <th scope="col" className="px-3 py-2 font-bold">
                  {he.rules.scoreDistance}
                </th>
                <th scope="col" className="px-3 py-2 font-bold">
                  {he.rules.scoreCards}
                </th>
              </tr>
            </thead>
            <tbody className="bg-[var(--color-surface-muted)]">
              <tr className="border-t border-[var(--color-border-subtle)]">
                <td className="px-3 py-2 font-numeric" dir="ltr">
                  {he.rules.scorePerfect}
                </td>
                <td className="px-3 py-2 font-bold">{config.perfectAward}</td>
              </tr>
              <tr className="border-t border-[var(--color-border-subtle)]">
                <td className="px-3 py-2 font-numeric" dir="ltr">
                  {he.rules.scoreClose}
                </td>
                <td className="px-3 py-2 font-bold">{config.closeAward}</td>
              </tr>
              <tr className="border-t border-[var(--color-border-subtle)]">
                <td className="px-3 py-2 font-numeric" dir="ltr">
                  {he.rules.scoreMiss}
                </td>
                <td className="px-3 py-2 font-bold">0</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h3 className="font-display text-[19px] font-extrabold text-[var(--color-navy)]">
            {he.rules.readerTitle}
          </h3>
          <p className="mt-1">{he.rules.reader}</p>
        </section>

        <section>
          <h3 className="font-display text-[19px] font-extrabold text-[var(--color-navy)]">
            {he.rules.revealTitle}
          </h3>
          <p className="mt-1">{he.rules.reveal}</p>
        </section>

        <section>
          <h3 className="font-display text-[19px] font-extrabold text-[var(--color-navy)]">
            {he.rules.winTitle}
          </h3>
          <p className="mt-1">{he.rules.win(config.targetCards)}</p>
        </section>

        <section className="rounded-[16px] bg-[var(--color-surface-accent-soft)] p-3">
          <h3 className="font-display text-[17px] font-extrabold text-[#8a4208]">
            {he.rules.tipTitle}
          </h3>
          <p className="mt-1 text-[14px] text-[#8a4208]">{he.rules.tip}</p>
        </section>
      </div>
    </Sheet>
  );
}
