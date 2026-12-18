import { useMutation, type UseMutationResult } from '@tanstack/react-query';

import { submitContactMessage } from '@/lib/api/contact-messages-api';
import type { ContactMessageInput } from '@/lib/contact/contact-message-schema';
import type { ApiRequestError } from '@/lib/errors/api-request-error';
import type { IContactMessageReceipt } from '@/types/cms';

export function useSubmitContactMessage(): UseMutationResult<
  IContactMessageReceipt,
  ApiRequestError,
  ContactMessageInput
> {
  return useMutation({ mutationFn: submitContactMessage });
}
