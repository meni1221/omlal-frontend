import { create } from 'zustand';
import { api, ApiError, isApiError } from '@/api/client';
import * as socketApi from '@/api/socket';
import { he } from '@/i18n';
import {
  DEFAULT_CONFIG,
  type AppConfig,
  type BusyAction,
  type ConnectionStatus,
  type GameStateView,
  type RevealPayload,
  type RoomClosedReason,
  type Session,
  type StateAck,
  type GuessAck,
} from '@/api/types';
import { toast } from './toastStore';

export const SESSION_KEY = 'omlal.session.v1';

function getStorage(): Storage | null {
  try {
    if (typeof window === 'undefined') return null;
    return window.sessionStorage;
  } catch {
    return null;
  }
}

function isSession(value: unknown): value is Session {
  if (!value || typeof value !== 'object') return false;
  const s = value as Record<string, unknown>;
  return (
    typeof s.roomCode === 'string' &&
    s.roomCode.length === 5 &&
    typeof s.playerId === 'string' &&
    typeof s.token === 'string' &&
    typeof s.name === 'string' &&
    typeof s.avatar === 'string'
  );
}

export function loadSession(): Session | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveSession(session: Session): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    /* quota or private mode — the in-memory session still works */
  }
}

export function clearStoredSession(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

function errorMessage(code: string | undefined, fallback?: string): string {
  if (code && code in he.errors) {
    return he.errors[code as keyof typeof he.errors];
  }
  return fallback?.trim() || he.errors.INTERNAL;
}

function sessionFromResponse(
  response: { roomCode: string; playerId: string; token: string },
  name: string,
  avatar: string,
): Session {
  return {
    roomCode: response.roomCode,
    playerId: response.playerId,
    token: response.token,
    name,
    avatar,
  };
}

interface GameStore {
  session: Session | null;
  state: GameStateView | null;
  connection: ConnectionStatus;
  error: string | null;
  busy: BusyAction;
  reveal: RevealPayload | null;
  roomClosed: RoomClosedReason | null;
  config: AppConfig;

  applyState: (state: GameStateView | null) => void;
  clearError: () => void;
  loadConfig: () => Promise<void>;
  wire: () => void;
  createRoom: (name: string, avatar: string, bots?: number) => Promise<boolean>;
  addBots: (count: number) => Promise<boolean>;
  removeBot: (botId: string) => Promise<boolean>;
  joinRoom: (
    code: string,
    name: string,
    avatar: string,
    resume?: boolean,
  ) => Promise<boolean>;
  subscribe: () => Promise<boolean>;
  startGame: () => Promise<boolean>;
  nextRound: () => Promise<boolean>;
  submitGuess: (value: number) => Promise<boolean>;
  requestReveal: () => void;
  restart: () => Promise<boolean>;
  togglePause: (paused: boolean) => Promise<boolean>;
  leave: () => Promise<void>;
  reset: () => void;
}

let wired = false;

export const useGameStore = create<GameStore>((set, get) => ({
  session: loadSession(),
  state: null,
  connection: 'idle',
  error: null,
  busy: null,
  reveal: null,
  roomClosed: null,
  config: DEFAULT_CONFIG,

  applyState: (next) => {
    if (!next) return;
    const current = get().state;
    if (current && current.roomCode !== next.roomCode) return;
    if (current && next.version <= current.version) {
      return;
    }
    set({
      state: next,
      error: null,
      roomClosed: null,
      reveal:
        next.phase === 'guessing' || next.phase === 'lobby' ? null : get().reveal,
    });
  },

  clearError: () => set({ error: null }),

  loadConfig: async () => {
    try {
      const config = await api.getConfig();
      set({ config });
    } catch {
      /* config is not a blocking dependency — keep the contract defaults */
    }
  },

  wire: () => {
    if (wired) return;
    wired = true;

    socketApi.onState((state) => get().applyState(state));

    socketApi.onReveal((payload) => set({ reveal: payload }));

    socketApi.onGameOver((payload) => {
      get().applyState(payload.state);
    });

    socketApi.onRoomClosed((payload) => {
      clearStoredSession();
      set({
        roomClosed: payload.reason,
        session: null,
        state: null,
        reveal: null,
        connection: 'idle',
      });
    });

    socketApi.onSocketError((payload) => {
      const message = errorMessage(payload.code, payload.message);
      set({ error: message });
      toast.error(message);
    });

    socketApi.onConnection((event) => {
      const previous = get().connection;
      set({ connection: event.status });

      if (event.status === 'connected') {
        const session = get().session;
        const recovered = previous === 'reconnecting' || previous === 'disconnected';
        if (recovered) toast.success(he.connection.restored);
        if (session) void get().subscribe();
      }
    });
  },

  createRoom: async (name, avatar, bots = 0) => {
    set({ busy: 'create', error: null });
    try {
      const response = await api.createRoom({ name, avatar, bots });
      const session = sessionFromResponse(response, name, avatar);
      saveSession(session);
      set({
        session,
        state: response.state,
        busy: null,
        error: null,
        roomClosed: null,
        reveal: null,
      });
      get().wire();
      socketApi.connect(session.token);
      void get().subscribe();
      return true;
    } catch (error) {
      const message = isApiError(error) ? error.message : he.errors.INTERNAL;
      set({ busy: null, error: message });
      toast.error(message);
      return false;
    }
  },

  addBots: async (count) => {
    const session = get().session;
    if (!session) return false;
    try {
      const response = await api.addBots(session.roomCode, session.token, count);
      get().applyState(response.state);
      toast.success(he.bots.added(count));
      return true;
    } catch (error) {
      toast.error(isApiError(error) ? error.message : he.errors.INTERNAL);
      return false;
    }
  },

  removeBot: async (botId) => {
    const session = get().session;
    if (!session) return false;
    try {
      const response = await api.removeBot(session.roomCode, session.token, botId);
      get().applyState(response.state);
      toast.success(he.bots.removed);
      return true;
    } catch (error) {
      toast.error(isApiError(error) ? error.message : he.errors.INTERNAL);
      return false;
    }
  },

  joinRoom: async (code, name, avatar, resume = false) => {
    const normalized = code.toUpperCase();
    const stored = get().session;
    const resuming =
      resume && stored !== null && stored.roomCode === normalized;
    set({ busy: 'join', error: null });
    try {
      const response = await api.joinRoom(normalized, {
        name,
        avatar,
        ...(resuming ? { playerId: stored.playerId, token: stored.token } : {}),
      });
      const session = sessionFromResponse(response, name, avatar);
      saveSession(session);
      set({
        session,
        state: response.state,
        busy: null,
        error: null,
        roomClosed: null,
        reveal: null,
      });
      get().wire();
      socketApi.connect(session.token);
      void get().subscribe();
      return true;
    } catch (error) {
      const message = isApiError(error) ? error.message : he.errors.INTERNAL;
      if (isApiError(error) && error.code === 'UNAUTHORIZED') {
        clearStoredSession();
        set({ session: null, busy: null, error: message });
      } else {
        set({ busy: null, error: message });
      }
      toast.error(message);
      return false;
    }
  },

  subscribe: async () => {
    const session = get().session;
    if (!session || get().roomClosed) return false;

    get().wire();
    socketApi.connect(session.token);
    set({
      connection: socketApi.isSocketConnected() ? 'connected' : 'connecting',
    });

    const ack = await socketApi.emitAck<StateAck>('room:subscribe', {
      roomCode: session.roomCode,
      token: session.token,
    });

    if (ack.ok) {
      get().applyState(ack.state);
      set({ connection: 'connected', error: null });
      return true;
    }

    const message = errorMessage(ack.error.code, ack.error.message);
    set({ error: message });
    if (ack.error.code === 'UNAUTHORIZED' || ack.error.code === 'NOT_FOUND') {
      clearStoredSession();
      set({ session: null, state: null, roomClosed: 'expired' });
      toast.error(
        ack.error.code === 'NOT_FOUND' ? he.room.notFoundToast : he.room.expiredToast,
      );
    }
    return false;
  },

  startGame: async () => {
    const session = get().session;
    if (!session) return false;
    set({ busy: 'start', error: null });

    const ack = await socketApi.emitAck<StateAck>('game:start', {
      roomCode: session.roomCode,
    });

    if (ack.ok) {
      get().applyState(ack.state);
      set({ busy: null });
      return true;
    }

    // REST fallback when the realtime ack timed out or was not understood.
    if (ack.error.code === 'INTERNAL') {
      try {
        const response = await api.startRoom(session.roomCode, session.token);
        get().applyState(response.state);
        set({ busy: null });
        return true;
      } catch (error) {
        const message = isApiError(error) ? error.message : he.errors.INTERNAL;
        set({ busy: null, error: message });
        toast.error(message);
        return false;
      }
    }

    const message = errorMessage(ack.error.code, ack.error.message);
    set({ busy: null, error: message });
    toast.error(message);
    return false;
  },

  nextRound: async () => {
    const session = get().session;
    if (!session) return false;
    set({ busy: 'next', error: null });

    const ack = await socketApi.emitAck<StateAck>('round:next', {
      roomCode: session.roomCode,
    });

    if (ack.ok) {
      get().applyState(ack.state);
      set({ busy: null });
      return true;
    }

    set({ busy: null });
    if (ack.error.code === 'CONFLICT') {
      toast.info(he.reveal.someoneAdvanced);
    } else {
      const message = errorMessage(ack.error.code, ack.error.message);
      set({ error: message });
      toast.error(message);
    }
    return false;
  },

  submitGuess: async (value) => {
    const session = get().session;
    if (!session) return false;
    set({ busy: 'guess', error: null });

    const ack = await socketApi.emitAck<GuessAck>('guess:submit', {
      roomCode: session.roomCode,
      value,
    });

    if (ack.ok) {
      get().applyState(ack.state);
      const current = get().state;
      if (current?.round && current.round.myGuess === null) {
        set({
          state: {
            ...current,
            round: {
              ...current.round,
              myGuess: value,
              submittedCount: ack.submittedCount ?? current.round.submittedCount,
            },
          },
        });
      }
      set({ busy: null });
      return true;
    }

    set({ busy: null });
    if (ack.error.code === 'CONFLICT') {
      toast.info(he.game.roundClosed);
    } else {
      const message = errorMessage(ack.error.code, ack.error.message);
      set({ error: message });
      toast.error(message);
    }
    return false;
  },

  requestReveal: () => {
    const session = get().session;
    if (!session) return;
    void socketApi
      .emitAck<StateAck>('round:reveal', { roomCode: session.roomCode })
      .then((ack) => {
        if (ack.ok) get().applyState(ack.state);
      });
  },

  restart: async () => {
    const session = get().session;
    if (!session) return false;
    set({ busy: 'restart', error: null });

    const ack = await socketApi.emitAck<StateAck>('game:restart', {
      roomCode: session.roomCode,
    });

    if (ack.ok) {
      get().applyState(ack.state);
      set({ busy: null, reveal: null });
      return true;
    }

    const message = errorMessage(ack.error.code, ack.error.message);
    set({ busy: null, error: message });
    toast.error(message);
    return false;
  },

  togglePause: async (paused) => {
    const session = get().session;
    if (!session) return false;
    const ack = await socketApi.emitAck<StateAck>('game:pause', {
      roomCode: session.roomCode,
      paused,
    });
    if (ack.ok) {
      get().applyState(ack.state);
      return true;
    }
    toast.error(errorMessage(ack.error.code, ack.error.message));
    return false;
  },

  leave: async () => {
    const session = get().session;
    set({ busy: 'leave' });
    if (session) {
      try {
        await socketApi.emitAck('room:leave', { roomCode: session.roomCode }, 2_000);
      } catch {
        /* leaving is best-effort */
      }
    }
    clearStoredSession();
    socketApi.disconnectSocket();
    set({
      session: null,
      state: null,
      connection: 'idle',
      error: null,
      busy: null,
      reveal: null,
      roomClosed: null,
    });
  },

  reset: () => {
    clearStoredSession();
    set({
      session: null,
      state: null,
      connection: 'idle',
      error: null,
      busy: null,
      reveal: null,
      roomClosed: null,
    });
  },
}));

/** Test/bootstrap helper: re-read the per-tab session after storage changes. */
export function hydrateSession(): void {
  useGameStore.setState({ session: loadSession() });
}

export { ApiError };
