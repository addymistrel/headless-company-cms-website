import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SiteFooter } from '@/components/layout/site-footer';
import { DEFAULT_SITE_SETTINGS } from '@/lib/cms/site-settings';

describe('SiteFooter', () => {
  it('shows the company name, footer text and copyright year from site settings', () => {
    render(
      <SiteFooter
        settings={{ ...DEFAULT_SITE_SETTINGS, companyName: 'Lumen Labs', footerText: 'Since 2015' }}
      />,
    );

    expect(screen.getByText('Since 2015')).toBeInTheDocument();
    expect(
      screen.getByText(`© ${new Date().getFullYear()} Lumen Labs. All rights reserved.`),
    ).toBeInTheDocument();
  });

  it('omits the footer text paragraph when it is empty', () => {
    const { container } = render(
      <SiteFooter settings={{ ...DEFAULT_SITE_SETTINGS, footerText: '' }} />,
    );

    expect(container.querySelectorAll('p')).toHaveLength(2);
  });
});
