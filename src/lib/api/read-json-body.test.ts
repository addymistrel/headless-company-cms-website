import { describe, expect, it } from 'vitest';

import { readJsonBody } from '@/lib/api/read-json-body';

const jsonRequest = (body: string, headers: Record<string, string> = {}): Request =>
  new Request('http://localhost/api', {
    method: 'POST',
    body,
    headers: { 'Content-Type': 'application/json', ...headers },
  });

describe('readJsonBody', () => {
  it('parses a JSON body', async () => {
    await expect(readJsonBody(jsonRequest('{"a":1}'))).resolves.toEqual({
      success: true,
      data: { a: 1 },
    });
  });

  it('rejects other content types with 415', async () => {
    const request = new Request('http://localhost/api', { method: 'POST', body: 'a=1' });

    await expect(readJsonBody(request)).resolves.toMatchObject({ success: false, status: 415 });
  });

  it('rejects invalid JSON with 400', async () => {
    await expect(readJsonBody(jsonRequest('{oops'))).resolves.toMatchObject({
      success: false,
      status: 400,
      message: 'Request body must be valid JSON',
    });
  });

  it('rejects bodies over the size limit with 413', async () => {
    await expect(
      readJsonBody(jsonRequest(JSON.stringify('a'.repeat(50))), 20),
    ).resolves.toMatchObject({ success: false, status: 413 });
    await expect(
      readJsonBody(jsonRequest('{}', { 'Content-Length': '999999' })),
    ).resolves.toMatchObject({ success: false, status: 413 });
  });
});
