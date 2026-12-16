import Image from 'next/image';
import Link from 'next/link';

import { urlForImage } from '@/lib/cms/image-url';
import { getTeamMemberHref } from '@/lib/navigation/team-member-href';
import type { ITeamMember } from '@/types/cms';

interface ITeamMemberCardProps {
  readonly member: ITeamMember;
}

const PHOTO_SIZE_PX = 480;

export function TeamMemberCard({ member }: ITeamMemberCardProps): React.JSX.Element {
  const { name, designation, bio, photo } = member;

  return (
    <article className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-shadow hover:shadow-md">
      {photo && (
        <Image
          src={urlForImage(photo).width(PHOTO_SIZE_PX).height(PHOTO_SIZE_PX).url()}
          alt={photo.alt ?? ''}
          width={PHOTO_SIZE_PX}
          height={PHOTO_SIZE_PX}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-square w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 className="text-lg font-semibold tracking-tight">
          <Link
            href={getTeamMemberHref(member.id)}
            className="after:absolute after:inset-0 hover:underline"
          >
            {name}
          </Link>
        </h3>
        <p className="text-sm font-medium text-primary">{designation}</p>
        <p className="line-clamp-3 text-sm text-muted-foreground">{bio}</p>
      </div>
    </article>
  );
}
