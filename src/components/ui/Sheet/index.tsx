import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import { he } from '@/i18n';
import { XIcon } from '@/components/ui/Icons';

export type SheetVariant = 'bottom' | 'full' | 'modal';

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  variant?: SheetVariant;
  dismissible?: boolean;
  className?: string;
  testId?: string;
  zIndex?: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Sheet({
  open,
  onClose,
  title,
  children,
  footer,
  variant = 'bottom',
  dismissible = true,
  className,
  testId,
  zIndex,
}: SheetProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const panel = panelRef.current;
    panel?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && dismissible) {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panel) return;
      const nodes = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (node) => node.offsetParent !== null,
      );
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
  }, [open, dismissible, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 flex"
      style={{ zIndex: zIndex ?? 'var(--z-sheet)' }}
      data-testid={testId}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => (dismissible ? onClose() : undefined)}
        className="animate-fade-in absolute inset-0 cursor-default bg-[rgba(20,33,61,0.55)]"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={clsx(
          'animate-sheet-up relative flex max-h-[92vh] w-full flex-col overflow-hidden bg-white shadow-[0_20px_60px_-20px_rgba(20,33,61,0.6)] outline-none',
          variant === 'bottom' && 'mt-auto rounded-t-[28px]',
          variant === 'full' && 'mt-auto max-h-[95vh] rounded-t-[28px]',
          variant === 'modal' && 'm-auto max-w-[400px] rounded-[24px]',
          className,
        )}
      >
        <div className="flex justify-center pt-2">
          <span className="h-1 w-10 rounded-full bg-[rgba(20,33,61,0.2)]" aria-hidden="true" />
        </div>
        <header className="flex min-h-[56px] items-center justify-between gap-3 px-5 pb-1 pt-1">
          <h2 id={titleId} className="font-display text-[20px] font-bold text-[var(--color-navy)]">
            {title}
          </h2>
          {dismissible && (
            <button
              type="button"
              onClick={onClose}
              aria-label={he.common.close}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-secondary)] transition hover:bg-[var(--color-surface-muted)] active:scale-95"
            >
              <XIcon size={22} />
            </button>
          )}
        </header>
        <div className="rule-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5">
          {children}
        </div>
        {footer && (
          <footer
            className="border-t border-[var(--color-border-subtle)] bg-white px-5 pt-4"
            style={{ paddingBottom: 'calc(16px + var(--safe-bottom))' }}
          >
            {footer}
          </footer>
        )}
      </div>
    </div>,
    document.body,
  );
}
