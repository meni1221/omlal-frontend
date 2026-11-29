import type { ReactNode } from 'react';
import { AssetIcon } from '@/components/ui';

export interface RuleCardProps {
  icon: string;
  tone?: 'blue' | 'orange';
  title: string;
  children: ReactNode;
}

export function RuleCard({ icon, tone = 'blue', title, children }: RuleCardProps) {
  return (
    <section className="rules-card">
      <div className="flex items-center gap-2">
        <AssetIcon name={icon} size={26} tone={tone} />
        <h3 className="font-display text-[17px] leading-tight text-[var(--color-navy)]">
          {title}
        </h3>
      </div>
      <p className="mt-1.5 text-[14px] leading-6 text-[var(--color-text-primary)]">
        {children}
      </p>
    </section>
  );
}
