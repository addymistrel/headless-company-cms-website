import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getTeamMember, getTeamMembers, toTeamMember } from '@/lib/cms/team-members';
import { CmsRequestError } from '@/lib/errors/cms-request-error';

const fetchCmsMock = vi.fn();

vi.mock('@/lib/cms/fetch-cms', () => ({
  fetchCms: (...args: unknown[]) => fetchCmsMock(...args),
}));

const PHOTO = {
  _type: 'image',
  asset: { _ref: 'image-abc-600x600-jpg', _type: 'reference' },
  alt: 'Portrait',
} as const;

describe('toTeamMember', () => {
  it('maps a complete CMS result', () => {
    const member = toTeamMember({
      id: 'team-alex',
      name: 'Alex Morgan',
      designation: 'Founder',
      bio: 'Builds things',
      expertise: ['Next.js'],
      photo: PHOTO,
    });

    expect(member).toEqual({
      id: 'team-alex',
      name: 'Alex Morgan',
      designation: 'Founder',
      bio: 'Builds things',
      expertise: ['Next.js'],
      photo: PHOTO,
    });
  });

  it('fills safe defaults and drops photos without an uploaded asset', () => {
    const member = toTeamMember({
      id: 'team-draft',
      name: 'Draft',
      expertise: ['Kept', ''],
      photo: { alt: 'missing file' } as never,
    });

    expect(member).toMatchObject({
      designation: '',
      bio: '',
      expertise: ['Kept'],
      photo: null,
    });
  });
});

describe('getTeamMembers', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('returns mapped members in CMS order', async () => {
    fetchCmsMock.mockResolvedValue([
      { id: 'a', name: 'First' },
      { id: 'b', name: 'Second' },
    ]);

    const members = await getTeamMembers();

    expect(members.map(({ id }) => id)).toEqual(['a', 'b']);
  });

  it('returns an empty list when the CMS returns nothing', async () => {
    fetchCmsMock.mockResolvedValue(null);

    await expect(getTeamMembers()).resolves.toEqual([]);
  });

  it('propagates CMS request failures', async () => {
    fetchCmsMock.mockRejectedValue(new CmsRequestError('CMS down'));

    await expect(getTeamMembers()).rejects.toBeInstanceOf(CmsRequestError);
  });
});

describe('getTeamMember', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('queries a single member by id', async () => {
    fetchCmsMock.mockResolvedValue({ id: 'team-alex', name: 'Alex' });

    const member = await getTeamMember('team-alex');

    expect(member?.name).toBe('Alex');
    expect(fetchCmsMock).toHaveBeenCalledWith(
      expect.objectContaining({ params: { id: 'team-alex' } }),
    );
  });

  it('returns null when the member does not exist', async () => {
    fetchCmsMock.mockResolvedValue(null);

    await expect(getTeamMember('team-missing')).resolves.toBeNull();
  });
});
