import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { he } from '@/i18n/he';
import { useGameStore } from '@/store/gameStore';
import { WifiOffIcon } from '@/components/ui';

export function useOnlineStatus(): boolean {
  const [online, setOnline] = useState(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine,
  );

  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return online;
}

export function ConnectionBanner() {
  const online = useOnlineStatus();
  const session = useGameStore((s) => s.session);
  const connection = useGameStore((s) => s.connection);
  const [recovered, setRecovered] = useState(false);
  const [wasDown, setWasDown] = useState(false);

  const down =
    !online ||
    (Boolean(session) && (connection === 'reconnecting' || connection === 'disconnected'));

  useEffect(() => {
    if (down) {
      setWasDown(true);
      setRecovered(false);
      return;
    }
    if (wasDown) {
      setRecovered(true);
      const timer = window.setTimeout(() => setRecovered(false), 1_500);
      return () => window.clearTimeout(timer);
    }
  }, [down, wasDown]);

  if (!down && !recovered) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={clsx(
        'flex min-h-[40px] items-center gap-2 px-4 py-2 text-[13px] font-semibold',
        down
          ? 'bg-[var(--color-orange-100)] text-[#8a4208]'
          : 'bg-[var(--color-success-soft)] text-[var(--color-success-700)]',
      )}
    >
      {down && <WifiOffIcon size={18} />}
      <span>
        {!online
          ? he.connection.offline
          : down
            ? he.connection.retrying
            : he.connection.online}
      </span>
    </div>
  );
}
