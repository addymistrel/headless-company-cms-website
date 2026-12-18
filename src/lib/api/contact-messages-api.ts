import type { IApiResource } from '@/lib/api/api-types';
import { fetchJson } from '@/lib/api/fetch-json';
import type { ContactMessageInput } from '@/lib/contact/contact-message-schema';
import type { IContactMessageReceipt } from '@/types/cms';

export const CONTACT_MESSAGES_ENDPOINT = '/api/contact-messages';

export async function submitContactMessage(
  input: ContactMessageInput,
): Promise<IContactMessageReceipt> {
  const { data } = await fetchJson<IApiResource<IContactMessageReceipt>>(
    CONTACT_MESSAGES_ENDPOINT,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    },
  );

  return data;
}
