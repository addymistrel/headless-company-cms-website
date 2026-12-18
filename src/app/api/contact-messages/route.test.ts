import { NextRequest } from 'next/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { POST } from '@/app/api/contact-messages/route';
import { CmsRequestError } from '@/lib/errors/cms-request-error';

const createContactMessageMock = vi.fn();

vi.mock('@/lib/cms/contact-messages', () => ({
  createContactMessage: (...args: unknown[]) => createContactMessageMock(...args),
}));

vi.mock('@/lib/logging/log-error', () => ({
  logError: vi.fn(),
}));

const VALID_BODY = { name: 'Priya', email: 'priya@example.com', message: 'We need a website.' };
const RECEIPT = { id: 'msg-1', submittedAt: '2026-12-17T10:00:00.000Z' };

let ipCounter = 0;

const request = (body: unknown, ip = `203.0.113.${(ipCounter += 1)}`): NextRequest =>
  new NextRequest('http://localhost/api/contact-messages', {
    method: 'POST',
    body: typeof body === 'string' ? body : JSON.stringify(body),
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
  });

describe('POST /api/contact-messages', () => {
  beforeEach(() => {
    vi.stubEnv('SANITY_API_WRITE_TOKEN', 'write-token');
    createContactMessageMock.mockReset().mockResolvedValue(RECEIPT);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('stores a valid message and returns 201 with the receipt', async () => {
    const response = await POST(request(VALID_BODY));

    expect(response.status).toBe(201);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    await expect(response.json()).resolves.toEqual({ data: RECEIPT });
    expect(createContactMessageMock).toHaveBeenCalledWith(expect.objectContaining(VALID_BODY));
  });

  it('returns 422 with field errors for invalid input', async () => {
    const response = await POST(request({ ...VALID_BODY, email: 'nope' }));

    expect(response.status).toBe(422);
    await expect(response.json()).resolves.toEqual({
      error: {
        message: 'Please fix the highlighted fields',
        fields: { email: 'Please enter a valid email address' },
      },
    });
    expect(createContactMessageMock).not.toHaveBeenCalled();
  });

  it('returns 400 for a body that is not valid JSON', async () => {
    const response = await POST(request('{oops'));

    expect(response.status).toBe(400);
  });

  it('pretends to accept spam caught by the honeypot without storing it', async () => {
    const response = await POST(request({ ...VALID_BODY, website: 'https://spam.example' }));

    expect(response.status).toBe(201);
    expect(createContactMessageMock).not.toHaveBeenCalled();
  });

  it('returns 429 with Retry-After once a client sends too many messages', async () => {
    const ip = '198.51.100.99';

    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect((await POST(request(VALID_BODY, ip))).status).toBe(201);
    }

    const response = await POST(request(VALID_BODY, ip));

    expect(response.status).toBe(429);
    expect(Number(response.headers.get('Retry-After'))).toBeGreaterThan(0);
  });

  it('returns 502 when the CMS cannot store the message', async () => {
    createContactMessageMock.mockRejectedValue(new CmsRequestError('CMS down'));

    const response = await POST(request(VALID_BODY));

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toEqual({
      error: { message: 'We could not send your message, please try again' },
    });
  });

  it('returns 500 when the write token is not configured', async () => {
    vi.stubEnv('SANITY_API_WRITE_TOKEN', '');

    const response = await POST(request(VALID_BODY));

    expect(response.status).toBe(500);
    expect(createContactMessageMock).not.toHaveBeenCalled();
  });
});
