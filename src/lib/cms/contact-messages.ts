import { getSanityWriteClient } from '@/lib/cms/sanity-write-client';
import { CmsRequestError } from '@/lib/errors/cms-request-error';
import type { ContactMessageData } from '@/lib/contact/contact-message-schema';
import type { IContactMessageReceipt } from '@/types/cms';

export const CONTACT_MESSAGE_DOCUMENT_TYPE = 'contactMessage';

export async function createContactMessage(
  { name, email, message }: ContactMessageData,
  submittedAt: Date = new Date(),
): Promise<IContactMessageReceipt> {
  const timestamp = submittedAt.toISOString();

  try {
    const document = await getSanityWriteClient().create({
      _type: CONTACT_MESSAGE_DOCUMENT_TYPE,
      status: 'new',
      name,
      email,
      message,
      submittedAt: timestamp,
    });

    return { id: document._id, submittedAt: timestamp };
  } catch (error: unknown) {
    throw new CmsRequestError('Failed to save the contact message', { cause: error });
  }
}
