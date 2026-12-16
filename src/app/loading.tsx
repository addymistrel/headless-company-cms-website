import { LoaderCircle } from 'lucide-react';

export default function Loading(): React.JSX.Element {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-3 py-32">
      <LoaderCircle className="size-8 animate-spin text-primary" aria-hidden />
      <span className="text-sm text-muted-foreground">Loading…</span>
    </div>
  );
}
