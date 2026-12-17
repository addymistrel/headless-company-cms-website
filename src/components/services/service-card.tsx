import Image from 'next/image';

import { ServiceFeatures } from '@/components/services/service-features';
import { ServicePrice } from '@/components/services/service-price';
import { urlForImage } from '@/lib/cms/image-url';
import type { ISanityImage, IService } from '@/types/cms';

interface IServiceCardProps {
  readonly service: IService;
  readonly priority?: boolean;
  readonly headingLevel?: 'h2' | 'h3';
}

const IMAGE_WIDTH_PX = 800;
const IMAGE_HEIGHT_PX = 500;

export function ServiceCard({
  service,
  priority = false,
  headingLevel: Heading = 'h2',
}: IServiceCardProps): React.JSX.Element {
  const { title, description, features, price, image } = service;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-shadow hover:shadow-md">
      {image && <ServiceCardImage image={image} priority={priority} />}
      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="space-y-2">
          <Heading className="text-xl font-semibold tracking-tight">{title}</Heading>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <ServiceFeatures features={features} />
        <div className="mt-auto border-t border-border pt-5">
          <ServicePrice price={price} />
        </div>
      </div>
    </article>
  );
}

function ServiceCardImage({
  image,
  priority,
}: {
  readonly image: ISanityImage;
  readonly priority: boolean;
}): React.JSX.Element {
  return (
    <Image
      src={urlForImage(image).width(IMAGE_WIDTH_PX).height(IMAGE_HEIGHT_PX).url()}
      alt={image.alt ?? ''}
      width={IMAGE_WIDTH_PX}
      height={IMAGE_HEIGHT_PX}
      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      className="aspect-[8/5] w-full object-cover"
      priority={priority}
    />
  );
}
