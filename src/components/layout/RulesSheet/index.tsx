import { he } from '@/i18n';
import type { AppConfig } from '@/api/types';
import { AssetIcon, Button, Sheet } from '@/components/ui';
import { RuleCard } from './RuleCard';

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
      <div className="space-y-3 pb-3">
        <div className="flex justify-center gap-2 py-1" aria-hidden="true">
          <span className="rules-mini-card -rotate-6" />
          <span className="rules-mini-card rules-mini-card--orange rotate-3" />
          <span className="rules-mini-card rules-mini-card--cream -rotate-2" />
        </div>

        <RuleCard icon="Trophy" tone="orange" title={he.rules.goalTitle}>
          {he.rules.goal(config.targetCards)}
        </RuleCard>

        <RuleCard icon="Game" title={he.rules.roundTitle}>
          {he.rules.round(config.roundSeconds)}
        </RuleCard>

        <section className="rule-card">
          <div className="rule-card__head">
            <span className="rule-card__icon">
              <AssetIcon name="Target" size={22} tone="orange" />
            </span>
            <h3 className="font-display text-[16px] font-black leading-tight text-[var(--color-navy)]">
              {he.rules.scoreTitle}
            </h3>
          </div>
          <table className="rule-table mt-2 w-full text-center text-[13px]">
            <caption className="sr-only">{he.rules.scoreTableCaption}</caption>
            <thead>
              <tr>
                <th scope="col" className="px-2 py-1.5">
                  {he.rules.scoreDistance}
                </th>
                <th scope="col" className="px-2 py-1.5">
                  {he.rules.scoreCards}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-2 py-1.5">{he.rules.scorePerfect}</td>
                <td className="px-2 py-1.5 font-numeric font-black">1</td>
              </tr>
              <tr>
                <td className="px-2 py-1.5">{he.rules.scoreMiss}</td>
                <td className="px-2 py-1.5 font-numeric font-black">0</td>
              </tr>
            </tbody>
          </table>
        </section>

        <RuleCard icon="User" title={he.rules.readerTitle}>
          {he.rules.reader}
        </RuleCard>

        <RuleCard icon="Ranking" tone="orange" title={he.rules.revealTitle}>
          {he.rules.reveal}
        </RuleCard>

        <RuleCard icon="Crown" title={he.rules.winTitle}>
          {he.rules.win(config.targetCards)}
        </RuleCard>

        <RuleCard icon="Time" title={he.rules.pauseTitle}>
          {he.rules.pause}
        </RuleCard>

        <RuleCard icon="Joystick" tone="orange" title={he.rules.botsTitle}>
          {he.rules.bots}
        </RuleCard>

        <div className="rules-card rules-card--tip">
          <p className="text-[14px] leading-6 text-[#8a4208]">{he.rules.tip}</p>
        </div>
      </div>
    </Sheet>
  );
}
