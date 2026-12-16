import { RotateCcw, TriangleAlert } from 'lucide-react';

import { StatusMessage } from '@/components/feedback/status-message';
import { PRIMARY_BUTTON_CLASS } from '@/components/ui/button-styles';

interface ILoadErrorProps {
  readonly title: string;
  readonly description: string;
  readonly isRetrying: boolean;
  readonly onRetry: () => void;
}

export function LoadError({
  title,
  description,
  isRetrying,
  onRetry,
}: ILoadErrorProps): React.JSX.Element {
  return (
    <StatusMessage
      icon={TriangleAlert}
      tone="destructive"
      headingLevel="h2"
      title={title}
      description={description}
    >
      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className={`${PRIMARY_BUTTON_CLASS} disabled:opacity-60`}
      >
        <RotateCcw className={`size-4 ${isRetrying ? 'animate-spin' : ''}`} aria-hidden />
        {isRetrying ? 'Retrying…' : 'Try again'}
      </button>
    </StatusMessage>
  );
}
