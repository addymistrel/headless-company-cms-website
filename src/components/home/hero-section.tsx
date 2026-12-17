import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

import { PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS } from '@/components/ui/button-styles';
import { SmartLink } from '@/components/ui/smart-link';
import { urlForImage } from '@/lib/cms/image-url';
import type { IHomePage, ISanityImage } from '@/types/cms';

type IHeroSectionProps = Pick<
  IHomePage,
  'heroTitle' | 'heroSubtitle' | 'primaryCta' | 'secondaryCta' | 'heroImage'
>;

const IMAGE_WIDTH_PX = 1200;
const IMAGE_HEIGHT_PX = 900;

export function HeroSection(props: IHeroSectionProps): React.JSX.Element {
  const { heroTitle, heroSubtitle, heroImage } = props;
  const isCentered = !heroImage;

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:py-28 lg:grid-cols-2">
      <div
        className={`space-y-6 ${isCentered ? 'mx-auto max-w-3xl text-center lg:col-span-2' : ''}`}
      >
        <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          {heroTitle}
        </h1>
        {heroSubtitle && <p className="text-lg text-muted-foreground md:text-xl">{heroSubtitle}</p>}
        <HeroActions {...props} isCentered={isCentered} />
      </div>
      {heroImage && <HeroImage image={heroImage} />}
    </section>
  );
}

function HeroActions({
  primaryCta,
  secondaryCta,
  isCentered,
}: IHeroSectionProps & { readonly isCentered: boolean }): React.JSX.Element | null {
  if (!primaryCta && !secondaryCta) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-3 ${isCentered ? 'justify-center' : ''}`}>
      {primaryCta && (
        <SmartLink href={primaryCta.href} className={PRIMARY_BUTTON_CLASS}>
          {primaryCta.label}
          <ArrowRight className="size-4" aria-hidden />
        </SmartLink>
      )}
      {secondaryCta && (
        <SmartLink href={secondaryCta.href} className={SECONDARY_BUTTON_CLASS}>
          {secondaryCta.label}
        </SmartLink>
      )}
    </div>
  );
}

function HeroImage({ image }: { readonly image: ISanityImage }): React.JSX.Element {
  return (
    <Image
      src={urlForImage(image).width(IMAGE_WIDTH_PX).height(IMAGE_HEIGHT_PX).url()}
      alt={image.alt ?? ''}
      width={IMAGE_WIDTH_PX}
      height={IMAGE_HEIGHT_PX}
      sizes="(min-width: 1024px) 50vw, 100vw"
      className="aspect-[4/3] w-full rounded-3xl object-cover"
      priority
    />
  );
}
