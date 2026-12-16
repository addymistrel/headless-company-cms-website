import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface IStatusMessageProps {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly description: string;
  readonly tone?: 'neutral' | 'destructive';
  readonly headingLevel?: 'h1' | 'h2' | 'h3';
  readonly children?: ReactNode;
}

const ICON_TONE_CLASS = {
  neutral: 'text-muted-foreground',
  destructive: 'text-destructive',
} as const;

export function StatusMessage({
  icon: Icon,
  title,
  description,
  tone = 'neutral',
  headingLevel: Heading = 'h1',
  children,
}: IStatusMessageProps): React.JSX.Element {
  return (
    <section className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
      <Icon className={`size-12 ${ICON_TONE_CLASS[tone]}`} aria-hidden />
      <Heading className="text-2xl font-semibold tracking-tight">{title}</Heading>
      <p className="text-muted-foreground">{description}</p>
      {children}
    </section>
  );
}
