import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import TeamMemberPage, { generateMetadata, generateStaticParams } from '@/app/team/[id]/page';

const getTeamMemberMock = vi.fn();
const getTeamMembersMock = vi.fn();

vi.mock('@/lib/cms/team-members', () => ({
  getTeamMember: (id: string) => getTeamMemberMock(id),
  getTeamMembers: () => getTeamMembersMock(),
}));

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

const MEMBER = {
  id: 'team-alex',
  name: 'Alex Morgan',
  designation: 'Founder',
  bio: 'Leads engineering.',
  expertise: ['Next.js', 'TypeScript'],
  photo: null,
};

const toProps = (id: string) => ({ params: Promise.resolve({ id }) });

describe('TeamMemberPage', () => {
  beforeEach(() => {
    getTeamMemberMock.mockReset();
    getTeamMembersMock.mockReset();
  });

  it('pre-renders a page for every team member', async () => {
    getTeamMembersMock.mockResolvedValue([MEMBER, { ...MEMBER, id: 'team-sam' }]);

    await expect(generateStaticParams()).resolves.toEqual([
      { id: 'team-alex' },
      { id: 'team-sam' },
    ]);
  });

  it('renders the team member profile', async () => {
    getTeamMemberMock.mockResolvedValue(MEMBER);

    render(await TeamMemberPage(toProps('team-alex')));

    expect(screen.getByRole('heading', { level: 1, name: MEMBER.name })).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to the team/i })).toHaveAttribute(
      'href',
      '/about',
    );
  });

  it('builds the page title from the member name and designation', async () => {
    getTeamMemberMock.mockResolvedValue(MEMBER);

    await expect(generateMetadata(toProps('team-alex'))).resolves.toMatchObject({
      title: 'Alex Morgan, Founder',
    });
  });

  it('shows the not found page for an unknown id', async () => {
    getTeamMemberMock.mockResolvedValue(null);

    await expect(TeamMemberPage(toProps('team-missing'))).rejects.toThrow('NEXT_NOT_FOUND');
  });
});
