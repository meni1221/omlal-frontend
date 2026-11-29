import type { components } from './schema';

/** Raw OpenAPI schemas, generated from the backend contract. Never hand-write API shapes. */
export type Schemas = components['schemas'];

export type GameStateView = Schemas['GameStateView'];
export type GamePhase = GameStateView['phase'];
export type PlayerView = Schemas['PlayerView'];
export type RoundView = Schemas['RoundView'];
export type PublicCard = Schemas['PublicCard'];
export type RevealedCard = Schemas['RevealedCard'];
export type GuessResult = Schemas['GuessResult'];
export type GuessOutcome = Schemas['GuessOutcome'];
export type TurnRecord = Schemas['TurnRecord'];
export type SessionResponse = Schemas['SessionResponse'];
export type AppConfig = Schemas['AppConfig'];
export type ErrorCode = Schemas['ErrorCode'];
export type ErrorEnvelope = Schemas['ErrorEnvelope'];
export type CreateRoomRequest = Schemas['CreateRoomRequest'];
export type JoinRoomRequest = Schemas['JoinRoomRequest'];
export type RoomStateResponse = Schemas['RoomStateResponse'];
export type CardListResponse = Schemas['CardListResponse'];
export type CategoryListResponse = Schemas['CategoryListResponse'];

/** The slice of a session this tab keeps in sessionStorage. */
export interface Session {
  roomCode: string;
  playerId: string;
  token: string;
  name: string;
  avatar: string;
}

export type ConnectionStatus =
  | 'idle'
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'disconnected';

export type BusyAction =
  | 'create'
  | 'join'
  | 'subscribe'
  | 'start'
  | 'guess'
  | 'next'
  | 'restart'
  | 'leave'
  | null;

export interface RevealPayload {
  roundIndex: number;
  card: RevealedCard;
  results: GuessResult[];
  awards: Record<string, number>;
}

export interface GameOverPayload {
  winnerIds: string[];
  state: GameStateView;
}

export type RoomClosedReason = 'expired' | 'empty' | 'host_left';

export interface RoomClosedPayload {
  reason: RoomClosedReason;
}

export interface SocketErrorPayload {
  code: ErrorCode;
  message: string;
}

export type AckOk<T> = { ok: true } & T;
export type AckErr = { ok: false; error: SocketErrorPayload };
export type Ack<T> = AckOk<T> | AckErr;

export interface StateAck {
  state: GameStateView;
}
export interface SubscribeAck extends StateAck {}
export interface GuessAck extends StateAck {
  submittedCount?: number;
}

/** Contract defaults — used until `/api/config` answers, and if it never does. */
export const DEFAULT_CONFIG: AppConfig = {
  minPlayers: 2,
  maxPlayers: 8,
  targetCards: 10,
  perfectRange: 5,
  closeRange: 15,
  perfectAward: 2,
  closeAward: 1,
  roundSeconds: 45,
  reconnectGraceSeconds: 60,
  aiEnabled: false,
  version: '1.0.0',
};

export function findPlayer(state: GameStateView | null, id: string | null): PlayerView | null {
  if (!state || !id) return null;
  return state.players.find((p) => p.id === id) ?? null;
}

/** The single player whose turn it is. */
export function turnPlayerOf(state: GameStateView | null): PlayerView | null {
  if (!state?.round) return null;
  return findPlayer(state, state.round.playerId);
}

/** Backwards-compatible alias used by the table/scoreboard. */
export const readerOf = turnPlayerOf;

export function connectedPendingGuessers(state: GameStateView | null): PlayerView[] {
  if (!state?.round || state.round.submittedCount > 0) return [];
  const player = turnPlayerOf(state);
  return player ? [player] : [];
}

export function sortedPlayersByCards(players: PlayerView[]): PlayerView[] {
  return [...players].sort((a, b) => b.cards - a.cards);
}

export function rankOf(players: PlayerView[], playerId: string): number {
  const sorted = sortedPlayersByCards(players);
  const target = sorted.find((p) => p.id === playerId);
  if (!target) return sorted.length + 1;
  return sorted.filter((p) => p.cards > target.cards).length + 1;
}

export function isWinner(state: GameStateView, playerId: string): boolean {
  return state.winnerIds.includes(playerId);
}

export function orderedResults(results: GuessResult[], players: PlayerView[]): GuessResult[] {
  const order = new Map(players.map((p, i) => [p.id, i]));
  return [...results].sort((a, b) => {
    if (b.awarded !== a.awarded) return b.awarded - a.awarded;
    const da = a.distance ?? Number.POSITIVE_INFINITY;
    const db = b.distance ?? Number.POSITIVE_INFINITY;
    if (da !== db) return da - db;
    return (order.get(a.playerId) ?? 0) - (order.get(b.playerId) ?? 0);
  });
}

/**
 * The reader bonus is only shown when it was actually earned: every non-reader
 * scored 0 and the reader scored at least one card.
 */
export function readerBonusEarned(
  _results: GuessResult[],
  _playerId: string | null,
): boolean {
  // The turn-based rules have no reader bonus; kept as a stable helper.
  return false;
}

export function topScorers(players: PlayerView[]): PlayerView[] {
  if (players.length === 0) return [];
  const best = Math.max(...players.map((p) => p.cards));
  return players.filter((p) => p.cards === best);
}
