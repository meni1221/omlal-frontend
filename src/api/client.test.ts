import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError, api } from './client';
import { he } from '@/i18n/he';

function jsonResponse(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response;
}

describe('api client error mapping', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('maps the documented error envelope to a typed Hebrew ApiError', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse(
          {
            error: {
              code: 'ROOM_FULL',
              message: 'החדר מלא',
              details: { maxPlayers: 8 },
            },
          },
          409,
        ),
      ),
    );

    await expect(
      api.createRoom({ name: 'דנה', avatar: 'panda' }),
    ).rejects.toMatchObject({
      name: 'ApiError',
      code: 'ROOM_FULL',
      status: 409,
      message: he.errors.ROOM_FULL,
    });
  });

  it('falls back to the server message for unknown codes', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse({ error: { code: 'SOMETHING_NEW', message: 'הודעה מהשרת' } }, 400),
      ),
    );

    const error = await api.getRoomState('K7M2Q').catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).message).toBe('הודעה מהשרת');
  });

  it('maps a network failure to NETWORK with a Hebrew message', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    await expect(api.getConfig()).rejects.toMatchObject({
      code: 'NETWORK',
      message: he.errors.NETWORK,
    });
  });

  it('returns parsed JSON on success', async () => {
    const config = {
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
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(config)));

    await expect(api.getConfig()).resolves.toEqual(config);
  });
});
