import type { ReactNode } from 'react';
import { AssetIcon } from '@/components/ui';

export interface RuleCardProps {
  icon: string;
  tone?: 'blue' | 'orange';
  title: string;
  children: ReactNode;
}

/** Each instruction is a tiny game card: navy outline, cream body, hard edge. */
export function RuleCard({ icon, tone = 'blue', title, children }: RuleCardProps) {
  return (
    <section className="rule-card">
      <div className="rule-card__head">
        <span className="rule-card__icon">
          <AssetIcon name={icon} size={22} tone={tone} />
        </span>
        <h3 className="font-display text-[16px] font-black leading-tight text-[var(--color-navy)]">
          {title}
        </h3>
      </div>
      <p className="mt-1.5 text-[13px] leading-[21px] text-[var(--color-navy)] opacity-85">
        {children}
      </p>
    </section>
  );
}
