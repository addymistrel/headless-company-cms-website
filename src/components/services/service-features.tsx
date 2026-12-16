import { Check } from 'lucide-react';

interface IServiceFeaturesProps {
  readonly features: readonly string[];
}

export function ServiceFeatures({ features }: IServiceFeaturesProps): React.JSX.Element | null {
  if (features.length === 0) {
    return null;
  }

  return (
    <ul className="space-y-2 text-sm" aria-label="What is included">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-2">
          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}
