import type { Metadata } from 'next';

import { MissionVision } from '@/components/about/mission-vision';
import { TeamGrid } from '@/components/team/team-grid';
import { PageHeader } from '@/components/ui/page-header';
import { getAboutPage } from '@/lib/cms/about-page';
import { getTeamMembers } from '@/lib/cms/team-members';

export async function generateMetadata(): Promise<Metadata> {
  const { intro } = await getAboutPage();

  return {
    title: 'About us',
    description: intro || 'Learn about our mission, our vision and the people behind our work.',
  };
}

export default async function AboutPage(): Promise<React.JSX.Element> {
  const [aboutPage, teamMembers] = await Promise.all([getAboutPage(), getTeamMembers()]);

  return (
    <>
      <PageHeader eyebrow="About us" title={aboutPage.title} description={aboutPage.intro} />
      <MissionVision mission={aboutPage.mission} vision={aboutPage.vision} />
      <TeamGrid heading={aboutPage.teamHeading} members={teamMembers} />
    </>
  );
}
