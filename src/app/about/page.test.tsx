import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import AboutPage, { generateMetadata } from '@/app/about/page';

const getAboutPageMock = vi.fn();
const getTeamMembersMock = vi.fn();

vi.mock('@/lib/cms/about-page', () => ({
  getAboutPage: () => getAboutPageMock(),
}));

vi.mock('@/lib/cms/team-members', () => ({
  getTeamMembers: () => getTeamMembersMock(),
}));

const ABOUT_PAGE = {
  title: 'We build digital products',
  intro: 'A small team',
  mission: 'Build great software',
  vision: 'Be the trusted partner',
  teamHeading: 'Meet the team',
};

describe('AboutPage', () => {
  beforeEach(() => {
    getAboutPageMock.mockReset().mockResolvedValue(ABOUT_PAGE);
    getTeamMembersMock.mockReset();
  });

  it('renders the CMS content and a card for every team member', async () => {
    getTeamMembersMock.mockResolvedValue([
      { id: 'a', name: 'Alex', designation: 'Founder', bio: 'Bio', expertise: [], photo: null },
      { id: 'b', name: 'Sam', designation: 'Designer', bio: 'Bio', expertise: [], photo: null },
    ]);

    render(await AboutPage());

    expect(screen.getByRole('heading', { level: 1, name: ABOUT_PAGE.title })).toBeInTheDocument();
    expect(screen.getByText(ABOUT_PAGE.mission)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Meet the team' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
  });

  it('shows an empty state when the CMS has no team members', async () => {
    getTeamMembersMock.mockResolvedValue([]);

    render(await AboutPage());

    expect(screen.getByRole('heading', { name: 'No team members yet' })).toBeInTheDocument();
  });

  it('uses the CMS intro as the page description', async () => {
    await expect(generateMetadata()).resolves.toEqual({
      title: 'About us',
      description: ABOUT_PAGE.intro,
    });
  });
});
