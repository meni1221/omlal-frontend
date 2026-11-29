import { useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { he } from '@/i18n/he';
import { useGameStore } from '@/store/gameStore';
import { Button, Card, EmptyState, Loader } from '@/components/ui';
import { ConnectionBanner } from '@/components/layout/ConnectionBanner';
import { HomeScreen } from './HomeScreen';
import { LobbyScreen } from './LobbyScreen';
import { GameScreen } from './GameScreen';

export function RoomScreen() {
  const { code = '' } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const session = useGameStore((s) => s.session);
  const state = useGameStore((s) => s.state);
  const roomClosed = useGameStore((s) => s.roomClosed);
  const busy = useGameStore((s) => s.busy);
  const error = useGameStore((s) => s.error);
  const subscribe = useGameStore((s) => s.subscribe);
  const reset = useGameStore((s) => s.reset);
  const requested = useRef<string | null>(null);

  const normalized = code.toUpperCase();
  const matches = session?.roomCode === normalized;

  useEffect(() => {
    if (!session || !matches) return;
    const key = `${normalized}:${session.playerId}`;
    if (requested.current === key) return;
    requested.current = key;
    void subscribe();
  }, [session, matches, normalized, subscribe]);

  if (roomClosed) {
    const body =
      roomClosed === 'host_left'
        ? he.room.closedHost
        : roomClosed === 'empty'
          ? he.room.closedEmpty
          : roomClosed === 'expired'
            ? he.room.closedExpired
            : he.room.closedUnknown;
    return (
      <div className="app-shell flex min-h-[100dvh] flex-col">
        <ConnectionBanner />
        <main className="flex flex-1 items-center px-4">
          <EmptyState
            title={he.room.closedTitle}
            body={body}
            actionLabel={he.common.home}
            onAction={() => {
              reset();
              navigate('/');
            }}
            secondaryLabel={he.room.joinOther}
            onSecondary={() => {
              reset();
              navigate('/');
            }}
            className="w-full"
          />
        </main>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="app-shell flex min-h-[100dvh] flex-col">
        <ConnectionBanner />
        <main className="flex flex-1 items-center px-4">
          <EmptyState
            title={he.room.notFoundTitle}
            body={he.room.missingSession}
            actionLabel={he.common.home}
            onAction={() => navigate('/')}
            className="w-full"
          />
        </main>
      </div>
    );
  }

  if (!matches) {
    return (
      <div className="app-shell flex min-h-[100dvh] flex-col">
        <ConnectionBanner />
        <main className="flex flex-1 items-center px-4">
          <EmptyState
            title={he.room.notFoundTitle}
            body={he.room.sessionMismatch}
            actionLabel={he.common.home}
            onAction={() => navigate('/')}
            className="w-full"
          />
        </main>
      </div>
    );
  }

  if (!state) {
    return (
      <div className="app-shell flex min-h-[100dvh] flex-col">
        <ConnectionBanner />
        <main className="flex flex-1 flex-col justify-center px-4">
          {error ? (
            <Card variant="plain" padding="spacious" className="text-center">
              <p className="text-[15px] font-semibold text-[var(--color-navy)]">{error}</p>
              <Button
                className="mt-4"
                variant="primary"
                loading={busy === 'subscribe'}
                onClick={() => void subscribe()}
              >
                {he.common.retry}
              </Button>
              <Button className="mt-2" variant="ghost" onClick={() => navigate('/')}>
                {he.common.home}
              </Button>
            </Card>
          ) : (
            <Loader variant="page" label={he.room.loading} />
          )}
        </main>
      </div>
    );
  }

  if (state.roomCode !== normalized) {
    // The URL and the live room disagree — never render another room's state.
    return <HomeScreen />;
  }

  if (state.phase === 'lobby') {
    return <LobbyScreen state={state} session={session} />;
  }

  return <GameScreen state={state} session={session} />;
}
