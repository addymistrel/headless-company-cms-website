import { Eye, Target, type LucideIcon } from 'lucide-react';

interface IMissionVisionProps {
  readonly mission: string;
  readonly vision: string;
}

interface IStatement {
  readonly title: string;
  readonly text: string;
  readonly icon: LucideIcon;
}

export function MissionVision({ mission, vision }: IMissionVisionProps): React.JSX.Element | null {
  const statements: readonly IStatement[] = [
    { title: 'Our mission', text: mission, icon: Target },
    { title: 'Our vision', text: vision, icon: Eye },
  ].filter(({ text }) => text.length > 0);

  if (statements.length === 0) {
    return null;
  }

  return (
    <section aria-label="Mission and vision" className="mx-auto max-w-6xl px-4 pb-20">
      <div className="grid gap-6 md:grid-cols-2">
        {statements.map(({ title, text, icon: Icon }) => (
          <article key={title} className="space-y-4 rounded-2xl border border-border bg-muted p-8">
            <Icon className="size-8 text-primary" aria-hidden />
            <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
            <p className="leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
