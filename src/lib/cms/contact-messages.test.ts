import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createContactMessage } from '@/lib/cms/contact-messages';
import { CmsRequestError } from '@/lib/errors/cms-request-error';

const createMock = vi.fn();

vi.mock('@/lib/cms/sanity-write-client', () => ({
  getSanityWriteClient: () => ({ create: createMock }),
}));

const MESSAGE = { name: 'Priya', email: 'priya@example.com', message: 'Hello there, team!' };
const SUBMITTED_AT = new Date('2026-12-17T10:00:00.000Z');

describe('createContactMessage', () => {
  beforeEach(() => {
    createMock.mockReset();
  });

  it('stores the message as a new contact message without the honeypot', async () => {
    createMock.mockResolvedValue({ _id: 'msg-1' });

    await expect(createContactMessage({ ...MESSAGE, website: '' }, SUBMITTED_AT)).resolves.toEqual({
      id: 'msg-1',
      submittedAt: SUBMITTED_AT.toISOString(),
    });
    expect(createMock).toHaveBeenCalledWith({
      _type: 'contactMessage',
      status: 'new',
      ...MESSAGE,
      submittedAt: SUBMITTED_AT.toISOString(),
    });
  });

  it('wraps CMS failures in a CmsRequestError', async () => {
    createMock.mockRejectedValue(new Error('Insufficient permissions'));

    await expect(createContactMessage(MESSAGE)).rejects.toBeInstanceOf(CmsRequestError);
  });
});
