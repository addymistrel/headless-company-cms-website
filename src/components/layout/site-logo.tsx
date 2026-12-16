import Image from 'next/image';
import Link from 'next/link';

import { urlForImage } from '@/lib/cms/image-url';
import type { ISanityImage } from '@/types/cms';

interface ISiteLogoProps {
  readonly companyName: string;
  readonly logo: ISanityImage | null;
}

const LOGO_SIZE_PX = 36;

export function SiteLogo({ companyName, logo }: ISiteLogoProps): React.JSX.Element {
  return (
    <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
      {logo && (
        <Image
          src={urlForImage(logo)
            .width(LOGO_SIZE_PX * 2)
            .height(LOGO_SIZE_PX * 2)
            .url()}
          alt={logo.alt ?? ''}
          width={LOGO_SIZE_PX}
          height={LOGO_SIZE_PX}
          className="rounded-md"
          priority
        />
      )}
      <span>{companyName}</span>
    </Link>
  );
}
