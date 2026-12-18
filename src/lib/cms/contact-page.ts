import { cache } from 'react';

import { fetchCms } from '@/lib/cms/fetch-cms';
import { CONTACT_PAGE_QUERY } from '@/lib/cms/queries/contact-page-query';
import type { IContactPage } from '@/types/cms';

type ContactPageResult = Partial<{ [Key in keyof IContactPage]: IContactPage[Key] | null }>;

export const DEFAULT_CONTACT_PAGE: IContactPage = {
  title: 'Get in touch',
  intro: '',
  email: '',
  phone: '',
  address: '',
  formHeading: 'Send us a message',
  successMessage: 'Thanks for reaching out. We will get back to you soon.',
};

export function toContactPage(result: ContactPageResult | null): IContactPage {
  const page = result ?? {};

  return {
    title: page.title || DEFAULT_CONTACT_PAGE.title,
    intro: page.intro ?? DEFAULT_CONTACT_PAGE.intro,
    email: page.email ?? DEFAULT_CONTACT_PAGE.email,
    phone: page.phone ?? DEFAULT_CONTACT_PAGE.phone,
    address: page.address ?? DEFAULT_CONTACT_PAGE.address,
    formHeading: page.formHeading || DEFAULT_CONTACT_PAGE.formHeading,
    successMessage: page.successMessage || DEFAULT_CONTACT_PAGE.successMessage,
  };
}

export const getContactPage = cache(async (): Promise<IContactPage> => {
  const result = await fetchCms<ContactPageResult | null>({ query: CONTACT_PAGE_QUERY });

  return toContactPage(result);
});
