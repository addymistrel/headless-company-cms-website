'use client';

import {
  ContactSuccess,
  SubmitButton,
  SubmitError,
} from '@/components/contact/contact-form-status';
import { FormField, type IFormFieldProps } from '@/components/contact/form-field';
import { HoneypotField } from '@/components/contact/honeypot-field';
import { useContactForm, type IContactFormState } from '@/hooks/use-contact-form';
import {
  CONTACT_FIELD_LIMITS,
  HONEYPOT_FIELD,
  type ContactField,
} from '@/lib/contact/contact-message-schema';

interface IContactFormProps {
  readonly heading: string;
  readonly successMessage: string;
}

const CARD_CLASS = 'relative rounded-2xl border border-border bg-muted p-6 md:p-8';

export function ContactForm({ heading, successMessage }: IContactFormProps): React.JSX.Element {
  const form = useContactForm();

  if (form.isSuccess) {
    return (
      <section aria-label="Contact form" className={CARD_CLASS}>
        <ContactSuccess message={successMessage} onReset={form.reset} />
      </section>
    );
  }

  return (
    <section aria-labelledby="contact-form-heading" className={CARD_CLASS}>
      <h2 id="contact-form-heading" className="text-2xl font-semibold tracking-tight">
        {heading}
      </h2>
      <form
        noValidate
        onSubmit={form.handleSubmit}
        aria-busy={form.isPending}
        className="mt-6 space-y-5"
      >
        <ContactFields form={form} />
        {form.submitError && <SubmitError message={form.submitError} />}
        <SubmitButton isPending={form.isPending} />
      </form>
    </section>
  );
}

const FIELD_CONFIGS = [
  { name: 'name', label: 'Name', autoComplete: 'name', maxLength: CONTACT_FIELD_LIMITS.name.max },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
    maxLength: CONTACT_FIELD_LIMITS.email.max,
  },
  { name: 'message', label: 'Message', rows: 6, maxLength: CONTACT_FIELD_LIMITS.message.max },
] as const satisfies readonly (Omit<IFormFieldProps, 'value' | 'onChange'> & {
  readonly name: ContactField;
})[];

function ContactFields({ form }: { readonly form: IContactFormState }): React.JSX.Element {
  const { values, fieldErrors, setValue } = form;
  const messageHint = `${values.message.length}/${CONTACT_FIELD_LIMITS.message.max}`;

  return (
    <>
      {FIELD_CONFIGS.map((config) => (
        <FormField
          key={config.name}
          {...config}
          hint={config.name === 'message' ? messageHint : undefined}
          value={values[config.name]}
          error={fieldErrors[config.name]}
          onChange={(value) => setValue(config.name, value)}
        />
      ))}
      <HoneypotField
        value={values[HONEYPOT_FIELD]}
        onChange={(value) => setValue(HONEYPOT_FIELD, value)}
      />
    </>
  );
}
