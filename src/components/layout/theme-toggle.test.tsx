import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ThemeToggle } from '@/components/layout/theme-toggle';

const setThemeMock = vi.fn();
const useThemeMock = vi.fn();

vi.mock('next-themes', () => ({
  useTheme: () => useThemeMock(),
}));

describe('ThemeToggle', () => {
  beforeEach(() => {
    setThemeMock.mockReset();
  });

  it('switches from light to dark', async () => {
    useThemeMock.mockReturnValue({ resolvedTheme: 'light', setTheme: setThemeMock });
    const user = userEvent.setup();
    render(<ThemeToggle />);

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }));

    expect(setThemeMock).toHaveBeenCalledWith('dark');
  });

  it('switches from dark to light', async () => {
    useThemeMock.mockReturnValue({ resolvedTheme: 'dark', setTheme: setThemeMock });
    const user = userEvent.setup();
    render(<ThemeToggle />);

    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }));

    expect(setThemeMock).toHaveBeenCalledWith('light');
  });
});
