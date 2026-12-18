import { CircleCheck, LoaderCircle, Send, TriangleAlert } from 'lucide-react';

import { PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS } from '@/components/ui/button-styles';

export function SubmitButton({ isPending }: { readonly isPending: boolean }): React.JSX.Element {
  const Icon = isPending ? LoaderCircle : Send;

  return (
    <button
      type="submit"
      disabled={isPending}
      className={`${PRIMARY_BUTTON_CLASS} w-full disabled:opacity-60 sm:w-auto`}
    >
      <Icon className={`size-4 ${isPending ? 'animate-spin' : ''}`} aria-hidden />
      {isPending ? 'Sending…' : 'Send message'}
    </button>
  );
}

export function SubmitError({ message }: { readonly message: string }): React.JSX.Element {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm"
    >
      <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
      <p>{message}</p>
    </div>
  );
}

interface IContactSuccessProps {
  readonly message: string;
  readonly onReset: () => void;
}

export function ContactSuccess({ message, onReset }: IContactSuccessProps): React.JSX.Element {
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-10 text-center">
      <CircleCheck className="size-12 text-primary" aria-hidden />
      <h2 className="text-2xl font-semibold tracking-tight">Message sent</h2>
      <p className="max-w-sm text-muted-foreground">{message}</p>
      <button type="button" onClick={onReset} className={SECONDARY_BUTTON_CLASS}>
        Send another message
      </button>
    </div>
  );
}
