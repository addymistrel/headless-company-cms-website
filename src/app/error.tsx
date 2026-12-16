'use client';

import { RotateCcw, TriangleAlert } from 'lucide-react';
import { useEffect } from 'react';

import { StatusMessage } from '@/components/feedback/status-message';
import { PRIMARY_BUTTON_CLASS } from '@/components/ui/button-styles';
import { logError } from '@/lib/logging/log-error';

interface IErrorPageProps {
  readonly error: unknown;
  readonly retry: () => void;
}

export default function ErrorPage({ error, retry }: IErrorPageProps): React.JSX.Element {
  useEffect(() => {
    logError(error, 'route-error');
  }, [error]);

  return (
    <StatusMessage
      icon={TriangleAlert}
      tone="destructive"
      title="Something went wrong"
      description="We couldn't load this page. Please try again in a moment."
    >
      <button type="button" onClick={retry} className={PRIMARY_BUTTON_CLASS}>
        <RotateCcw className="size-4" aria-hidden />
        Try again
      </button>
    </StatusMessage>
  );
}
