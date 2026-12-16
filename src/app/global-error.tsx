'use client';

import './globals.css';

import { RotateCcw, TriangleAlert } from 'lucide-react';
import { useEffect } from 'react';

import { StatusMessage } from '@/components/feedback/status-message';
import { PRIMARY_BUTTON_CLASS } from '@/components/ui/button-styles';
import { logError } from '@/lib/logging/log-error';

interface IGlobalErrorProps {
  readonly error: unknown;
  readonly retry: () => void;
}

export default function GlobalError({ error, retry }: IGlobalErrorProps): React.JSX.Element {
  useEffect(() => {
    logError(error, 'global-error');
  }, [error]);

  return (
    <html lang="en">
      <body>
        <title>Something went wrong</title>
        <StatusMessage
          icon={TriangleAlert}
          tone="destructive"
          title="Something went wrong"
          description="The site couldn't load. Please try again in a moment."
        >
          <button type="button" onClick={retry} className={PRIMARY_BUTTON_CLASS}>
            <RotateCcw className="size-4" aria-hidden />
            Try again
          </button>
        </StatusMessage>
      </body>
    </html>
  );
}
