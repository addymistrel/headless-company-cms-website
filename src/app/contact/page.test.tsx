import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import ContactPage, { generateMetadata } from '@/app/contact/page';
import { DEFAULT_CONTACT_PAGE } from '@/lib/cms/contact-page';
import { renderWithQueryClient } from '@/test/render-with-query-client';

const getContactPageMock = vi.fn();

vi.mock('@/lib/cms/contact-page', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/cms/contact-page')>()),
  getContactPage: () => getContactPageMock(),
}));

const CONTACT_PAGE = {
  title: 'Let us build something',
  intro: 'We reply within a day',
  email: 'hello@example.com',
  phone: '+91 98765 43210',
  address: 'Bengaluru',
  formHeading: 'Write to us',
  successMessage: 'Thanks!',
};

describe('ContactPage', () => {
  beforeEach(() => {
    getContactPageMock.mockReset().mockResolvedValue(CONTACT_PAGE);
  });

  it('renders the CMS content, contact links and the form', async () => {
    renderWithQueryClient(await ContactPage());

    expect(screen.getByRole('heading', { level: 1, name: CONTACT_PAGE.title })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: CONTACT_PAGE.email })).toHaveAttribute(
      'href',
      'mailto:hello@example.com',
    );
    expect(screen.getByRole('link', { name: CONTACT_PAGE.phone })).toHaveAttribute(
      'href',
      'tel:+919876543210',
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Write to us' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send message' })).toBeInTheDocument();
  });

  it('hides the contact details section when the CMS has none', async () => {
    getContactPageMock.mockResolvedValue(DEFAULT_CONTACT_PAGE);

    renderWithQueryClient(await ContactPage());

    expect(screen.queryByRole('heading', { name: 'Contact details' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Get in touch' })).toBeInTheDocument();
  });

  it('uses the CMS intro as the page description', async () => {
    await expect(generateMetadata()).resolves.toEqual({
      title: 'Contact',
      description: CONTACT_PAGE.intro,
    });
  });
});
