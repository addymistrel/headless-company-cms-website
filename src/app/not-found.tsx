import { FileQuestion, House } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { StatusMessage } from '@/components/feedback/status-message';
import { PRIMARY_BUTTON_CLASS } from '@/components/ui/button-styles';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound(): React.JSX.Element {
  return (
    <StatusMessage
      icon={FileQuestion}
      title="Page not found"
      description="The page you're looking for doesn't exist or has been moved."
    >
      <Link href="/" className={PRIMARY_BUTTON_CLASS}>
        <House className="size-4" aria-hidden />
        Back to home
      </Link>
    </StatusMessage>
  );
}
