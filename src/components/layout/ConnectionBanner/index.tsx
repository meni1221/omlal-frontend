import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { he } from '@/i18n';
import { useGameStore } from '@/store/gameStore';
import { Logo } from '@/components/ui';
import { WifiOffIcon } from '@/components/ui/Icons';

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
        'connection-banner flex min-h-[46px] items-center gap-2 px-4 py-2 font-display text-[13px] font-extrabold',
        down ? 'connection-banner--down' : 'connection-banner--up',
      )}
    >
      {down ? (
        <>
          <Logo size={38} />
          <span className="flex flex-col leading-tight">
            <span>{he.connection.offlineTitle}</span>
            <span className="font-body text-[11px] font-medium opacity-80">
              {!online ? he.connection.offline : he.connection.retrying}
            </span>
          </span>
          <WifiOffIcon size={20} className="ms-auto shrink-0" />
        </>
      ) : (
        <span>{he.connection.online}</span>
      )}
    </div>
  );
}
