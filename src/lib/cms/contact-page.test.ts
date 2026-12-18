import { beforeEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_CONTACT_PAGE, getContactPage, toContactPage } from '@/lib/cms/contact-page';
import { CmsRequestError } from '@/lib/errors/cms-request-error';

const fetchCmsMock = vi.fn();

vi.mock('@/lib/cms/fetch-cms', () => ({
  fetchCms: (...args: unknown[]) => fetchCmsMock(...args),
}));

describe('toContactPage', () => {
  it('maps a complete CMS result', () => {
    const contactPage = {
      title: 'Talk to us',
      intro: 'We reply fast',
      email: 'hello@example.com',
      phone: '+1 555 0100',
      address: '1 Main Street',
      formHeading: 'Write to us',
      successMessage: 'Thanks!',
    };

    expect(toContactPage(contactPage)).toEqual(contactPage);
  });

  it('falls back to defaults when the document has not been created', () => {
    expect(toContactPage(null)).toEqual(DEFAULT_CONTACT_PAGE);
  });

  it('uses default text for blank headings and success messages', () => {
    const contactPage = toContactPage({ title: '', formHeading: null, successMessage: '' });

    expect(contactPage.title).toBe(DEFAULT_CONTACT_PAGE.title);
    expect(contactPage.formHeading).toBe(DEFAULT_CONTACT_PAGE.formHeading);
    expect(contactPage.successMessage).toBe(DEFAULT_CONTACT_PAGE.successMessage);
    expect(contactPage.email).toBe('');
  });
});

describe('getContactPage', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('returns the mapped contact page', async () => {
    fetchCmsMock.mockResolvedValue({ title: 'Contact' });

    await expect(getContactPage()).resolves.toMatchObject({ title: 'Contact' });
  });

  it('propagates CMS request failures', async () => {
    fetchCmsMock.mockRejectedValue(new CmsRequestError('CMS down'));

    await expect(getContactPage()).rejects.toBeInstanceOf(CmsRequestError);
  });
});
