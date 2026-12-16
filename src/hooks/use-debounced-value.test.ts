import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useDebouncedValue } from '@/hooks/use-debounced-value';

describe('useDebouncedValue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('only updates after the value stops changing for the delay', () => {
    const { result, rerender } = renderHook(({ value }) => useDebouncedValue(value, 300), {
      initialProps: { value: 'd' },
    });

    rerender({ value: 'de' });
    act(() => vi.advanceTimersByTime(200));
    rerender({ value: 'des' });
    act(() => vi.advanceTimersByTime(200));

    expect(result.current).toBe('d');

    act(() => vi.advanceTimersByTime(100));

    expect(result.current).toBe('des');
  });
});
