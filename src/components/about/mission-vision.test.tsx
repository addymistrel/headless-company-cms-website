import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { MissionVision } from '@/components/about/mission-vision';

describe('MissionVision', () => {
  it('shows both statements', () => {
    render(<MissionVision mission="Build great software" vision="Be the trusted partner" />);

    expect(screen.getByRole('heading', { name: 'Our mission' })).toBeInTheDocument();
    expect(screen.getByText('Build great software')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Our vision' })).toBeInTheDocument();
    expect(screen.getByText('Be the trusted partner')).toBeInTheDocument();
  });

  it('hides a statement that is empty in the CMS', () => {
    render(<MissionVision mission="Build great software" vision="" />);

    expect(screen.queryByRole('heading', { name: 'Our vision' })).not.toBeInTheDocument();
  });

  it('renders nothing when both statements are empty', () => {
    const { container } = render(<MissionVision mission="" vision="" />);

    expect(container).toBeEmptyDOMElement();
  });
});
