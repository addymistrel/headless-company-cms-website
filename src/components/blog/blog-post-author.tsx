import Image from 'next/image';

import { urlForImage } from '@/lib/cms/image-url';
import { formatPublishedDate } from '@/lib/format/format-date';
import type { IBlogAuthor } from '@/types/cms';

interface IBlogPostAuthorProps {
  readonly author: IBlogAuthor | null;
  readonly publishedAt: string;
}

const AVATAR_SIZE_PX = 32;

export function BlogPostAuthor({ author, publishedAt }: IBlogPostAuthorProps): React.JSX.Element {
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground">
      {author?.photo && (
        <Image
          src={urlForImage(author.photo)
            .width(AVATAR_SIZE_PX * 2)
            .height(AVATAR_SIZE_PX * 2)
            .url()}
          alt=""
          width={AVATAR_SIZE_PX}
          height={AVATAR_SIZE_PX}
          className="size-8 rounded-full object-cover"
        />
      )}
      <p>
        {author && <span className="font-medium text-foreground">{author.name}</span>}
        {author && <span aria-hidden> · </span>}
        <time dateTime={publishedAt}>{formatPublishedDate(publishedAt)}</time>
      </p>
    </div>
  );
}
