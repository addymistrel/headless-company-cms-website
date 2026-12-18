import { describe, expect, it } from 'vitest';

import {
  getFirstInvalidField,
  isSpamSubmission,
  toContactFieldErrors,
  validateContactMessage,
} from '@/lib/contact/contact-message-schema';

const VALID_INPUT = {
  name: '  Priya Shah ',
  email: ' priya@example.com ',
  message: 'We need a new marketing website.',
};

describe('validateContactMessage', () => {
  it('accepts a valid message and trims every field', () => {
    expect(validateContactMessage(VALID_INPUT)).toEqual({
      success: true,
      data: { name: 'Priya Shah', email: 'priya@example.com', message: VALID_INPUT.message },
    });
  });

  it('returns the first error for each invalid field', () => {
    expect(validateContactMessage({ name: ' ', email: 'not-an-email', message: 'Hi' })).toEqual({
      success: false,
      fieldErrors: {
        name: 'Please enter your name',
        email: 'Please enter a valid email address',
        message: 'Message must be at least 10 characters',
      },
    });
  });

  it('rejects missing fields and non-object bodies', () => {
    const result = validateContactMessage({});

    expect(result.success).toBe(false);
    expect(result.success ? {} : result.fieldErrors).toEqual({
      name: 'Please enter your name',
      email: 'Please enter your email address',
      message: 'Please enter a message',
    });
    expect(validateContactMessage('text').success).toBe(false);
  });

  it('asks for a longer name when it is a single character', () => {
    const result = validateContactMessage({ ...VALID_INPUT, name: 'P' });

    expect(result.success ? {} : result.fieldErrors).toEqual({
      name: 'Name must be at least 2 characters',
    });
  });

  it('rejects a message over the maximum length', () => {
    const result = validateContactMessage({ ...VALID_INPUT, message: 'a'.repeat(2001) });

    expect(result.success ? {} : result.fieldErrors).toEqual({
      message: 'Message must be at most 2000 characters',
    });
  });
});

describe('isSpamSubmission', () => {
  it('flags submissions that fill the hidden honeypot field', () => {
    expect(isSpamSubmission({ ...VALID_INPUT, website: 'https://spam.example' })).toBe(true);
    expect(isSpamSubmission({ ...VALID_INPUT, website: '  ' })).toBe(false);
    expect(isSpamSubmission(VALID_INPUT)).toBe(false);
  });
});

describe('field error helpers', () => {
  it('keeps only known contact fields from API errors', () => {
    expect(toContactFieldErrors({ email: 'Taken', other: 'Ignored' })).toEqual({ email: 'Taken' });
  });

  it('finds the first invalid field in form order', () => {
    expect(getFirstInvalidField({ message: 'Too short', email: 'Invalid' })).toBe('email');
    expect(getFirstInvalidField({})).toBeUndefined();
  });
});
