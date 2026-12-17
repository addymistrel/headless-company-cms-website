import { NextRequest } from 'next/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { POST } from '@/app/api/revalidations/route';

const parseBodyMock = vi.fn();
const revalidatePathMock = vi.fn();

vi.mock('next-sanity/webhook', () => ({
  parseBody: (...args: unknown[]) => parseBodyMock(...args),
}));

vi.mock('next/cache', () => ({
  revalidatePath: (...args: unknown[]) => revalidatePathMock(...args),
}));

vi.mock('@/lib/logging/log-error', () => ({
  logError: vi.fn(),
}));

const SECRET = 'test-secret';

const request = (): NextRequest =>
  new NextRequest('http://localhost/api/revalidations', { method: 'POST', body: '{}' });

describe('POST /api/revalidations', () => {
  beforeEach(() => {
    vi.stubEnv('SANITY_REVALIDATE_SECRET', SECRET);
    parseBodyMock.mockReset();
    revalidatePathMock.mockReset();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('revalidates the pages affected by the published document', async () => {
    parseBodyMock.mockResolvedValue({ isValidSignature: true, body: { _type: 'service' } });

    const response = await POST(request());

    expect(parseBodyMock).toHaveBeenCalledWith(expect.any(NextRequest), SECRET, true);
    expect(revalidatePathMock.mock.calls).toEqual([
      ['/services', undefined],
      ['/', undefined],
    ]);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      data: { revalidated: ['/services', '/'] },
    });
  });

  it('rejects requests with an invalid signature', async () => {
    parseBodyMock.mockResolvedValue({ isValidSignature: false, body: { _type: 'service' } });

    const response = await POST(request());

    expect(response.status).toBe(401);
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });

  it('rejects a body without a document type', async () => {
    parseBodyMock.mockResolvedValue({ isValidSignature: true, body: {} });

    const response = await POST(request());

    expect(response.status).toBe(400);
  });

  it('fails safely when the secret is not configured', async () => {
    vi.stubEnv('SANITY_REVALIDATE_SECRET', '');

    const response = await POST(request());

    expect(response.status).toBe(500);
    expect(parseBodyMock).not.toHaveBeenCalled();
  });

  it('returns 500 when parsing the webhook fails', async () => {
    parseBodyMock.mockRejectedValue(new Error('bad json'));

    const response = await POST(request());

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({ error: { message: 'Failed to revalidate' } });
  });
});
