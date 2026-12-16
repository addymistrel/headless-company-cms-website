import type { IServicePrice, PriceUnit } from '@/types/cms';

const PRICE_LOCALE = 'en-US';

const PRICE_UNIT_LABELS: Record<PriceUnit, string> = {
  project: 'per project',
  month: 'per month',
  hour: 'per hour',
};

export function formatAmount({ amount, currency }: IServicePrice): string {
  return new Intl.NumberFormat(PRICE_LOCALE, {
    style: 'currency',
    currency,
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

export function formatPriceUnit(unit: PriceUnit): string {
  return PRICE_UNIT_LABELS[unit];
}
