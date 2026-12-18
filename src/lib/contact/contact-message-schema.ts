import { z } from 'zod';

export const CONTACT_FIELD_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  message: { min: 10, max: 2000 },
} as const;

export const HONEYPOT_FIELD = 'website';

export const contactMessageSchema = z.object({
  name: z
    .string({ error: 'Please enter your name' })
    .trim()
    .min(1, 'Please enter your name')
    .min(
      CONTACT_FIELD_LIMITS.name.min,
      `Name must be at least ${CONTACT_FIELD_LIMITS.name.min} characters`,
    )
    .max(
      CONTACT_FIELD_LIMITS.name.max,
      `Name must be at most ${CONTACT_FIELD_LIMITS.name.max} characters`,
    ),
  email: z
    .string({ error: 'Please enter your email address' })
    .trim()
    .min(1, 'Please enter your email address')
    .max(CONTACT_FIELD_LIMITS.email.max, 'Email address is too long')
    .pipe(z.email({ error: 'Please enter a valid email address' })),
  message: z
    .string({ error: 'Please enter a message' })
    .trim()
    .min(
      CONTACT_FIELD_LIMITS.message.min,
      `Message must be at least ${CONTACT_FIELD_LIMITS.message.min} characters`,
    )
    .max(
      CONTACT_FIELD_LIMITS.message.max,
      `Message must be at most ${CONTACT_FIELD_LIMITS.message.max} characters`,
    ),
  [HONEYPOT_FIELD]: z.string().optional(),
});

export type ContactMessageInput = z.input<typeof contactMessageSchema>;

export type ContactMessageData = z.output<typeof contactMessageSchema>;

export type ContactField = 'name' | 'email' | 'message';

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactValidationResult =
  | { readonly success: true; readonly data: ContactMessageData }
  | { readonly success: false; readonly fieldErrors: ContactFieldErrors };

const CONTACT_FIELDS: readonly ContactField[] = ['name', 'email', 'message'];

export function validateContactMessage(input: unknown): ContactValidationResult {
  const result = contactMessageSchema.safeParse(input);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const { fieldErrors } = z.flattenError(result.error);
  const firstMessages = Object.fromEntries(
    Object.entries(fieldErrors).map(([field, messages]) => [field, messages?.[0] ?? '']),
  );

  return { success: false, fieldErrors: toContactFieldErrors(firstMessages) };
}

export function isSpamSubmission(data: ContactMessageData): boolean {
  return Boolean(data[HONEYPOT_FIELD]?.trim());
}

export function toContactFieldErrors(fields: Readonly<Record<string, string>>): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  CONTACT_FIELDS.forEach((field) => {
    if (fields[field]) {
      errors[field] = fields[field];
    }
  });

  return errors;
}

export function getFirstInvalidField(errors: ContactFieldErrors): ContactField | undefined {
  return CONTACT_FIELDS.find((field) => errors[field]);
}
