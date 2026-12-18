import { screen } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ContactForm } from '@/components/contact/contact-form';
import { ApiRequestError } from '@/lib/errors/api-request-error';
import { renderWithQueryClient } from '@/test/render-with-query-client';

const submitContactMessageMock = vi.fn();

vi.mock('@/lib/api/contact-messages-api', () => ({
  submitContactMessage: (input: unknown) => submitContactMessageMock(input),
}));

const SUCCESS_MESSAGE = 'Thanks, we will reply soon.';

const renderForm = (): void => {
  renderWithQueryClient(
    <ContactForm heading="Send us a message" successMessage={SUCCESS_MESSAGE} />,
  );
};

const fillForm = async (user: UserEvent, email = 'priya@example.com'): Promise<void> => {
  await user.type(screen.getByLabelText('Name'), 'Priya');
  await user.type(screen.getByLabelText('Email'), email);
  await user.type(screen.getByLabelText('Message'), 'We need a new website.');
};

describe('ContactForm', () => {
  beforeEach(() => {
    submitContactMessageMock.mockReset();
  });

  it('shows field errors and focuses the first invalid field without calling the API', async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(screen.getByText('Please enter your name')).toBeInTheDocument();
    expect(screen.getByText('Please enter your email address')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveFocus();
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');
    expect(submitContactMessageMock).not.toHaveBeenCalled();
  });

  it('clears a field error as soon as the visitor edits that field', async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(screen.getByRole('button', { name: 'Send message' }));
    await user.type(screen.getByLabelText('Name'), 'P');

    expect(screen.queryByText('Please enter your name')).not.toBeInTheDocument();
  });

  it('sends the message and shows the CMS success message', async () => {
    const user = userEvent.setup();
    submitContactMessageMock.mockResolvedValue({ id: 'msg-1', submittedAt: '2026-12-17' });
    renderForm();

    await fillForm(user);
    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText(SUCCESS_MESSAGE)).toBeInTheDocument();
    expect(submitContactMessageMock).toHaveBeenCalledWith({
      name: 'Priya',
      email: 'priya@example.com',
      message: 'We need a new website.',
      website: '',
    });

    await user.click(screen.getByRole('button', { name: 'Send another message' }));

    expect(screen.getByLabelText('Name')).toHaveValue('');
  });

  it('shows a sending state while the request is in flight', async () => {
    const user = userEvent.setup();
    submitContactMessageMock.mockReturnValue(new Promise(() => undefined));
    renderForm();

    await fillForm(user);
    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByRole('button', { name: 'Sending…' })).toBeDisabled();
  });

  it('shows the API error and the server field errors when sending fails', async () => {
    const user = userEvent.setup();
    submitContactMessageMock.mockRejectedValue(
      new ApiRequestError('Please fix the highlighted fields', 422, {
        fields: { email: 'This address cannot receive mail' },
      }),
    );
    renderForm();

    await fillForm(user);
    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Please fix the highlighted fields');
    expect(screen.getByText('This address cannot receive mail')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toHaveFocus();
  });
});
