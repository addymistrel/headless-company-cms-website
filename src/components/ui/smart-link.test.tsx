import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SmartLink } from '@/components/ui/smart-link';

describe('SmartLink', () => {
  it('renders internal paths as in-app links', () => {
    render(<SmartLink href="/contact">Contact</SmartLink>);

    const link = screen.getByRole('link', { name: 'Contact' });

    expect(link).toHaveAttribute('href', '/contact');
    expect(link).not.toHaveAttribute('target');
  });

  it('opens external links in a new tab without leaking the opener', () => {
    render(<SmartLink href="https://example.com">Docs</SmartLink>);

    const link = screen.getByRole('link', { name: 'Docs' });

    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders unsafe links as plain text', () => {
    render(<SmartLink href="javascript:alert(1)">Click</SmartLink>);

    expect(screen.getByText('Click')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
