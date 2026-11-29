import { io, type Socket } from 'socket.io-client';
import { he } from '@/i18n/he';
import type {
  Ack,
  ConnectionStatus,
  GameOverPayload,
  GameStateView,
  RevealPayload,
  RoomClosedPayload,
  SocketErrorPayload,
} from './types';

export const SOCKET_URL = (
  (import.meta.env?.VITE_SOCKET_URL as string | undefined) ??
  (import.meta.env?.VITE_API_URL as string | undefined) ??
  'http://localhost:4000'
).replace(/\/+$/, '');

export interface ConnectionEvent {
  status: ConnectionStatus;
  reason?: string;
}

type Handler<T> = (payload: T) => void;

const listeners = new Map<string, Set<Handler<never>>>();

function subscribe<T>(event: string, handler: Handler<T>): () => void {
  let set = listeners.get(event);
  if (!set) {
    set = new Set();
    listeners.set(event, set);
  }
  set.add(handler as Handler<never>);
  return () => {
    set?.delete(handler as Handler<never>);
  };
}

function dispatch<T>(event: string, payload: T): void {
  const set = listeners.get(event);
  if (!set) return;
  for (const handler of set) {
    (handler as Handler<T>)(payload);
  }
}

let socket: Socket | null = null;
let currentToken: string | null = null;
let wired = false;

function wire(instance: Socket): void {
  if (wired) return;
  wired = true;

  instance.on('connect', () => {
    dispatch<ConnectionEvent>('connection', { status: 'connected' });
  });

  instance.on('disconnect', (reason: string) => {
    const status: ConnectionStatus = reason === 'io client disconnect' ? 'idle' : 'reconnecting';
    dispatch<ConnectionEvent>('connection', { status, reason });
  });

  instance.on('connect_error', (error: Error) => {
    dispatch<ConnectionEvent>('connection', {
      status: 'disconnected',
      reason: error.message,
    });
  });

  instance.io.on('reconnect_attempt', (attempt: number) => {
    dispatch<ConnectionEvent>('connection', {
      status: 'reconnecting',
      reason: `attempt ${attempt}`,
    });
  });

  instance.on('state:update', (state: GameStateView) => {
    dispatch<GameStateView>('state', state);
  });

  instance.on('round:revealed', (payload: RevealPayload) => {
    dispatch<RevealPayload>('reveal', payload);
  });

  instance.on('game:over', (payload: GameOverPayload) => {
    dispatch<GameOverPayload>('gameOver', payload);
  });

  instance.on('room:closed', (payload: RoomClosedPayload) => {
    dispatch<RoomClosedPayload>('roomClosed', payload);
  });

  instance.on('error:event', (payload: SocketErrorPayload) => {
    dispatch<SocketErrorPayload>('socketError', payload);
  });
}

/** Create (or reuse) the singleton connection for this tab. */
export function connect(token: string): Socket {
  currentToken = token;
  if (!socket) {
    socket = io(SOCKET_URL, {
      auth: { token },
      autoConnect: true,
      reconnection: true,
      reconnectionDelay: 500,
      reconnectionDelayMax: 8_000,
      reconnectionAttempts: Number.POSITIVE_INFINITY,
      timeout: 10_000,
    });
    wire(socket);
    return socket;
  }

  socket.auth = { token };
  if (!socket.connected) socket.connect();
  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
    currentToken = null;
    wired = false;
  }
}

export function isSocketConnected(): boolean {
  return Boolean(socket?.connected);
}

export function currentSocketToken(): string | null {
  return currentToken;
}

/**
 * Promise wrapper around an ack-based client→server event.
 * Never rejects: a timeout becomes a typed `INTERNAL` ack so the UI can recover.
 */
export function emitAck<T>(
  event: string,
  payload: Record<string, unknown>,
  timeoutMs = 8_000,
): Promise<Ack<T>> {
  return new Promise((resolve) => {
    if (!socket) {
      resolve({
        ok: false,
        error: { code: 'INTERNAL', message: he.errors.NETWORK },
      });
      return;
    }

    let settled = false;
    const finish = (value: Ack<T>) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(value);
    };

    const timer = setTimeout(() => {
      finish({
        ok: false,
        error: { code: 'INTERNAL', message: he.errors.NETWORK },
      });
    }, timeoutMs);

    socket.emit(event, payload, (response: Ack<T>) => {
      if (!response || typeof response !== 'object') {
        finish({
          ok: false,
          error: { code: 'INTERNAL', message: he.errors.INTERNAL },
        });
        return;
      }
      finish(response);
    });
  });
}

export const onState = (handler: Handler<GameStateView>) => subscribe('state', handler);
export const onReveal = (handler: Handler<RevealPayload>) => subscribe('reveal', handler);
export const onGameOver = (handler: Handler<GameOverPayload>) =>
  subscribe('gameOver', handler);
export const onRoomClosed = (handler: Handler<RoomClosedPayload>) =>
  subscribe('roomClosed', handler);
export const onSocketError = (handler: Handler<SocketErrorPayload>) =>
  subscribe('socketError', handler);
export const onConnection = (handler: Handler<ConnectionEvent>) =>
  subscribe('connection', handler);
