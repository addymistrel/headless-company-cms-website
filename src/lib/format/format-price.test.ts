import { describe, expect, it } from 'vitest';

import { formatAmount, formatPriceUnit } from '@/lib/format/format-price';

describe('formatAmount', () => {
  it('formats whole amounts without decimals and with thousands separators', () => {
    expect(formatAmount({ amount: 4500, currency: 'USD', unit: 'project' })).toBe('$4,500');
  });

  it('keeps two decimals for fractional amounts', () => {
    expect(formatAmount({ amount: 99.5, currency: 'USD', unit: 'hour' })).toBe('$99.50');
  });

  it('uses the symbol of the given currency', () => {
    expect(formatAmount({ amount: 1200, currency: 'EUR', unit: 'month' })).toBe('€1,200');
    expect(formatAmount({ amount: 50000, currency: 'INR', unit: 'project' })).toBe('₹50,000');
  });
});

describe('formatPriceUnit', () => {
  it('turns a price unit into readable text', () => {
    expect(formatPriceUnit('project')).toBe('per project');
    expect(formatPriceUnit('month')).toBe('per month');
    expect(formatPriceUnit('hour')).toBe('per hour');
  });
});
