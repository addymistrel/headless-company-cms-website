import { formatAmount, formatPriceUnit } from '@/lib/format/format-price';
import type { IServicePrice } from '@/types/cms';

interface IServicePriceProps {
  readonly price: IServicePrice;
}

export function ServicePrice({ price }: IServicePriceProps): React.JSX.Element {
  return (
    <p className="flex flex-wrap items-baseline gap-x-1.5">
      <span className="text-sm text-muted-foreground">Starting at</span>
      <span className="text-2xl font-semibold text-foreground">{formatAmount(price)}</span>
      <span className="text-sm text-muted-foreground">{formatPriceUnit(price.unit)}</span>
    </p>
  );
}
