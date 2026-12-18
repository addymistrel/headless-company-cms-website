import { useState, type FormEvent } from 'react';

import { useSubmitContactMessage } from '@/hooks/use-submit-contact-message';
import {
  getFirstInvalidField,
  HONEYPOT_FIELD,
  toContactFieldErrors,
  validateContactMessage,
  type ContactField,
  type ContactFieldErrors,
} from '@/lib/contact/contact-message-schema';
import type { ApiRequestError } from '@/lib/errors/api-request-error';

export interface IContactFormValues {
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly [HONEYPOT_FIELD]: string;
}

export type ContactFormField = keyof IContactFormValues;

export interface IContactFormState {
  readonly values: IContactFormValues;
  readonly fieldErrors: ContactFieldErrors;
  readonly submitError: string | null;
  readonly isPending: boolean;
  readonly isSuccess: boolean;
  readonly setValue: (field: ContactFormField, value: string) => void;
  readonly handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
  readonly reset: () => void;
}

interface IContactFormFields {
  readonly values: IContactFormValues;
  readonly fieldErrors: ContactFieldErrors;
  readonly setValue: (field: ContactFormField, value: string) => void;
  readonly showErrors: (form: HTMLFormElement, errors: ContactFieldErrors) => void;
  readonly clear: () => void;
}

export const EMPTY_CONTACT_FORM: IContactFormValues = {
  name: '',
  email: '',
  message: '',
  [HONEYPOT_FIELD]: '',
};

function focusField(form: HTMLFormElement, field: ContactField | undefined): void {
  const element = field ? form.elements.namedItem(field) : null;

  if (element instanceof HTMLElement) {
    element.focus();
  }
}

function useContactFormFields(): IContactFormFields {
  const [values, setValues] = useState<IContactFormValues>(EMPTY_CONTACT_FORM);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});

  return {
    values,
    fieldErrors,
    setValue: (field, value) => {
      setValues((current) => ({ ...current, [field]: value }));
      setFieldErrors((current) => ({ ...current, [field]: undefined }));
    },
    showErrors: (form, errors) => {
      setFieldErrors(errors);
      focusField(form, getFirstInvalidField(errors));
    },
    clear: () => {
      setValues(EMPTY_CONTACT_FORM);
      setFieldErrors({});
    },
  };
}

export function useContactForm(): IContactFormState {
  const mutation = useSubmitContactMessage();
  const fields = useContactFormFields();

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const form = event.currentTarget;
    const validation = validateContactMessage(fields.values);

    fields.showErrors(form, validation.success ? {} : validation.fieldErrors);

    if (validation.success) {
      mutation.mutate(fields.values, {
        onError: (error: ApiRequestError) =>
          fields.showErrors(form, toContactFieldErrors(error.fields)),
      });
    }
  };

  return {
    values: fields.values,
    fieldErrors: fields.fieldErrors,
    submitError: mutation.error?.message ?? null,
    isPending: mutation.isPending,
    isSuccess: mutation.isSuccess,
    setValue: fields.setValue,
    handleSubmit,
    reset: () => {
      fields.clear();
      mutation.reset();
    },
  };
}
