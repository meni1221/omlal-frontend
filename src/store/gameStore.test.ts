import { beforeEach, describe, expect, it } from 'vitest';
import type { GameStateView } from '@/api/types';
import {
  SESSION_KEY,
  clearStoredSession,
  hydrateSession,
  loadSession,
  saveSession,
  useGameStore,
} from './gameStore';

function makeState(version: number, phase: GameStateView['phase'] = 'guessing'): GameStateView {
  return {
    roomCode: 'K7M2Q',
    phase,
    hostId: 'p_1',
    players: [
      {
        id: 'p_1',
        name: 'דנה',
        avatar: 'panda',
        cards: 0,
        isHost: true,
        isReader: false,
        isBot: false,
        connected: true,
        hasGuessed: false,
        cardValues: [20, 50],
        guessedCards: [],
      },
      {
        id: 'p_2',
        name: 'יוסי',
        avatar: 'fox',
        cards: 0,
        isHost: false,
        isReader: true,
        isBot: false,
        connected: true,
        hasGuessed: false,
        cardValues: [20, 50],
        guessedCards: [],
      },
    ],
    round: {
      index: 1,
      playerId: 'p_2',
      card: { id: 'c001', text: 'פגישה שהתחילה באיחור', category: 'עבודה' },
      revealedCard: null,
      myGuess: null,
      submittedCount: 0,
      totalGuessers: 2,
      deadlineAt: '2026-11-29T10:00:00.000Z',
      results: null,
    },
    targetCards: 10,
    winnerIds: [],
    history: [],
    paused: false,
    pausedRemainingMs: null,
    version,
    updatedAt: '2026-11-29T09:59:00.000Z',
    serverTime: '2026-11-29T09:59:00.000Z',
  };
}

describe('gameStore', () => {
  beforeEach(() => {
    sessionStorage.clear();
    useGameStore.setState({
      session: null,
      state: null,
      connection: 'idle',
      error: null,
      busy: null,
      reveal: null,
      roomClosed: null,
    });
  });

  it('applies state versions monotonically and ignores stale or duplicate pushes', () => {
    const store = useGameStore.getState();

    store.applyState(makeState(5));
    expect(useGameStore.getState().state?.version).toBe(5);

    store.applyState(makeState(4, 'lobby'));
    expect(useGameStore.getState().state?.version).toBe(5);
    expect(useGameStore.getState().state?.phase).toBe('guessing');

    store.applyState(makeState(5, 'reveal'));
    expect(useGameStore.getState().state?.phase).toBe('guessing');

    store.applyState(makeState(6, 'reveal'));
    expect(useGameStore.getState().state?.version).toBe(6);
    expect(useGameStore.getState().state?.phase).toBe('reveal');
  });

  it('does not let a different room overwrite the current room state', () => {
    const store = useGameStore.getState();
    store.applyState(makeState(3));
    store.applyState({ ...makeState(4), roomCode: 'ZZZZZ' });
    expect(useGameStore.getState().state?.roomCode).toBe('K7M2Q');
  });

  it('persists, hydrates and clears the per-tab session', () => {
    const session = {
      roomCode: 'K7M2Q',
      playerId: 'p_1',
      token: 'v1.token.sig',
      name: 'דנה',
      avatar: 'panda',
    };

    saveSession(session);
    expect(sessionStorage.getItem(SESSION_KEY)).toBe(JSON.stringify(session));
    expect(loadSession()).toEqual(session);

    useGameStore.setState({ session: null });
    hydrateSession();
    expect(useGameStore.getState().session).toEqual(session);

    clearStoredSession();
    expect(loadSession()).toBeNull();
  });

  it('ignores corrupt persisted sessions', () => {
    sessionStorage.setItem(SESSION_KEY, '{not-json');
    expect(loadSession()).toBeNull();

    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ roomCode: 'ABC' }));
    expect(loadSession()).toBeNull();
  });
});
