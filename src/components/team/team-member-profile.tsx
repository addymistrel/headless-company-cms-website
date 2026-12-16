import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { urlForImage } from '@/lib/cms/image-url';
import type { ITeamMember } from '@/types/cms';

interface ITeamMemberProfileProps {
  readonly member: ITeamMember;
}

const PHOTO_SIZE_PX = 640;

export function TeamMemberProfile({ member }: ITeamMemberProfileProps): React.JSX.Element {
  const { name, designation, bio, expertise, photo } = member;

  return (
    <article className="mx-auto max-w-5xl px-4 py-16 md:py-24">
      <BackToTeamLink />
      <div className="grid items-start gap-10 md:grid-cols-[2fr_3fr]">
        {photo && (
          <Image
            src={urlForImage(photo).width(PHOTO_SIZE_PX).height(PHOTO_SIZE_PX).url()}
            alt={photo.alt ?? ''}
            width={PHOTO_SIZE_PX}
            height={PHOTO_SIZE_PX}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="aspect-square w-full rounded-2xl object-cover"
            priority
          />
        )}
        <div className="space-y-6">
          <header className="space-y-2">
            <h1 className="text-4xl font-semibold tracking-tight">{name}</h1>
            <p className="text-lg font-medium text-primary">{designation}</p>
          </header>
          <p className="text-lg leading-relaxed text-muted-foreground">{bio}</p>
          <TeamMemberExpertise expertise={expertise} />
        </div>
      </div>
    </article>
  );
}

function BackToTeamLink(): React.JSX.Element {
  return (
    <Link
      href="/about"
      className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
    >
      <ArrowLeft className="size-4" aria-hidden />
      Back to the team
    </Link>
  );
}

function TeamMemberExpertise({
  expertise,
}: {
  readonly expertise: readonly string[];
}): React.JSX.Element | null {
  if (expertise.length === 0) {
    return null;
  }

  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold tracking-wide uppercase">Expertise</h2>
      <ul className="flex flex-wrap gap-2">
        {expertise.map((skill) => (
          <li key={skill} className="rounded-full border border-border px-3 py-1 text-sm">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
