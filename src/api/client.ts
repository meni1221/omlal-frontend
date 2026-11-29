import { he } from '@/i18n/he';
import type {
  AppConfig,
  CreateRoomRequest,
  ErrorCode,
  ErrorEnvelope,
  JoinRoomRequest,
  RoomStateResponse,
  SessionResponse,
} from './types';

export type ApiErrorCode = ErrorCode | 'NETWORK';

export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number;
  readonly details?: Record<string, unknown>;

  constructor(
    code: ApiErrorCode,
    message: string,
    status = 0,
    details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

const KNOWN_CODES = new Set<string>(Object.keys(he.errors));

export function hebrewMessageForCode(code: string | null | undefined): string | null {
  if (!code) return null;
  if (KNOWN_CODES.has(code)) return he.errors[code as keyof typeof he.errors];
  return null;
}

export function messageForError(error: unknown): string {
  if (isApiError(error)) return error.message;
  if (error instanceof Error && error.message) {
    return he.errors.INTERNAL;
  }
  return he.errors.INTERNAL;
}

export const API_BASE = (
  (import.meta.env?.VITE_API_URL as string | undefined) ?? 'http://localhost:4000'
).replace(/\/+$/, '');

const REQUEST_TIMEOUT_MS = 12_000;

interface RequestOptions {
  method?: 'GET' | 'POST' | 'DELETE';
  body?: unknown;
  token?: string;
  timeoutMs?: number;
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, token, timeoutMs = REQUEST_TIMEOUT_MS } = options;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
  } catch {
    throw new ApiError('NETWORK', he.errors.NETWORK, 0);
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    let envelope: ErrorEnvelope | null = null;
    try {
      envelope = (await response.json()) as ErrorEnvelope;
    } catch {
      envelope = null;
    }
    const code = envelope?.error?.code;
    const message =
      hebrewMessageForCode(code) ??
      (envelope?.error?.message?.trim() || he.errors.INTERNAL);
    throw new ApiError(
      (code as ErrorCode | undefined) ?? 'INTERNAL',
      message,
      response.status,
      envelope?.error?.details,
    );
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

function roomPath(code: string): string {
  return `/api/rooms/${encodeURIComponent(code.toUpperCase())}`;
}

export const api = {
  getConfig(): Promise<AppConfig> {
    return request<AppConfig>('/api/config');
  },

  createRoom(input: CreateRoomRequest): Promise<SessionResponse> {
    return request<SessionResponse>('/api/rooms', { method: 'POST', body: input });
  },

  joinRoom(code: string, input: JoinRoomRequest): Promise<SessionResponse> {
    return request<SessionResponse>(`${roomPath(code)}/join`, {
      method: 'POST',
      body: input,
    });
  },

  getRoomState(code: string): Promise<RoomStateResponse> {
    return request<RoomStateResponse>(roomPath(code));
  },

  startRoom(code: string, token: string): Promise<RoomStateResponse> {
    return request<RoomStateResponse>(`${roomPath(code)}/start`, {
      method: 'POST',
      token,
    });
  },

  addBots(code: string, token: string, count: number): Promise<RoomStateResponse> {
    return request<RoomStateResponse>(`${roomPath(code)}/bots`, {
      method: 'POST',
      token,
      body: { count },
    });
  },

  removeBot(code: string, token: string, botId: string): Promise<RoomStateResponse> {
    return request<RoomStateResponse>(
      `${roomPath(code)}/bots/${encodeURIComponent(botId)}`,
      { method: 'DELETE', token },
    );
  },
};
