import Image from 'next/image';

import { getImageDimensions } from '@/lib/cms/image-dimensions';
import { urlForImage } from '@/lib/cms/image-url';
import type { IPortableTextImage } from '@/types/cms';

interface IPortableTextImageProps {
  readonly value: IPortableTextImage;
}

const MAX_WIDTH_PX = 1200;
const FALLBACK_ASPECT_RATIO = 16 / 9;

export function PortableTextImage({ value }: IPortableTextImageProps): React.JSX.Element | null {
  if (!value.asset?._ref) {
    return null;
  }

  const aspectRatio = getImageDimensions(value.asset._ref)?.aspectRatio ?? FALLBACK_ASPECT_RATIO;
  const height = Math.round(MAX_WIDTH_PX / aspectRatio);

  return (
    <figure className="my-8">
      <Image
        src={urlForImage(value).width(MAX_WIDTH_PX).url()}
        alt={value.alt ?? ''}
        width={MAX_WIDTH_PX}
        height={height}
        sizes="(min-width: 768px) 720px, 100vw"
        className="w-full rounded-2xl"
      />
      {value.alt && (
        <figcaption className="mt-2 text-center text-sm text-muted-foreground">
          {value.alt}
        </figcaption>
      )}
    </figure>
  );
}
