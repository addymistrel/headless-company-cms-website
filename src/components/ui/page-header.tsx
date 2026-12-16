interface IPageHeaderProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
}

export function PageHeader({ eyebrow, title, description }: IPageHeaderProps): React.JSX.Element {
  return (
    <header className="mx-auto max-w-3xl space-y-4 px-4 pt-16 pb-12 text-center md:pt-24">
      {eyebrow && (
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">{eyebrow}</p>
      )}
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
      {description && <p className="text-lg text-muted-foreground">{description}</p>}
    </header>
  );
}
