interface ICardGridSkeletonProps {
  readonly label: string;
  readonly cardCount?: number;
}

const DEFAULT_CARD_COUNT = 6;

export function CardGridSkeleton({
  label,
  cardCount = DEFAULT_CARD_COUNT,
}: ICardGridSkeletonProps): React.JSX.Element {
  return (
    <div role="status" aria-label={label} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: cardCount }, (_, index) => (
        <div
          key={index}
          aria-hidden
          className="animate-pulse overflow-hidden rounded-2xl border border-border"
        >
          <div className="aspect-video bg-muted" />
          <div className="space-y-3 p-6">
            <div className="h-5 w-3/4 rounded bg-muted" />
            <div className="h-4 w-full rounded bg-muted" />
            <div className="h-4 w-5/6 rounded bg-muted" />
            <div className="h-4 w-1/3 rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}
