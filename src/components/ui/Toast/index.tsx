import { useEffect } from 'react';
import clsx from 'clsx';
import { he } from '@/i18n';
import { useToastStore, type ToastItem } from '@/store/toastStore';
import { AlertIcon, CheckIcon, InfoIcon, XIcon } from '@/components/ui/Icons';

function ToastRow({ item }: { item: ToastItem }) {
  const dismiss = useToastStore((s) => s.dismiss);

  useEffect(() => {
    const timeout = window.setTimeout(
      () => dismiss(item.id),
      item.tone === 'error' ? 5_000 : 3_500,
    );
    return () => window.clearTimeout(timeout);
  }, [dismiss, item.id, item.tone]);

  const Icon = item.tone === 'error' ? AlertIcon : item.tone === 'success' ? CheckIcon : InfoIcon;

  return (
    <div
      role={item.tone === 'error' ? 'alert' : 'status'}
      aria-live={item.tone === 'error' ? 'assertive' : 'polite'}
      className={clsx(
        'animate-fade-in pointer-events-auto flex min-h-[48px] w-full items-center gap-2.5 rounded-[16px] border bg-white px-3 py-2.5 shadow-[var(--shadow-md)]',
        item.tone === 'error' &&
          'border-[#ffc9cc] border-s-[3px] border-s-[color:var(--color-danger-500)]',
        item.tone === 'success' && 'border-[#b7ecd8]',
        item.tone === 'info' && 'border-[var(--color-border)]',
      )}
    >
      <Icon
        size={20}
        className={clsx(
          item.tone === 'error' && 'text-[var(--color-danger-700)]',
          item.tone === 'success' && 'text-[var(--color-success-700)]',
          item.tone === 'info' && 'text-[var(--color-blue-700)]',
        )}
      />
      <p className="flex-1 text-[14px] font-semibold leading-5 text-[var(--color-navy)]">
        {item.message}
      </p>
      <button
        type="button"
        onClick={() => dismiss(item.id)}
        aria-label={he.common.dismiss}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)]"
      >
        <XIcon size={16} />
      </button>
    </div>
  );
}

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 mx-auto flex w-full max-w-[420px] flex-col gap-2 px-4"
      style={{
        bottom: 'calc(var(--safe-dock-padding) + 76px)',
        zIndex: 'var(--z-toast)',
      }}
    >
      {toasts.map((item) => (
        <ToastRow key={item.id} item={item} />
      ))}
    </div>
  );
}
