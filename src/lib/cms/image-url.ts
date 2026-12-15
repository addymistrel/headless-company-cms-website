import { createImageUrlBuilder, type ImageUrlBuilder } from '@sanity/image-url';

import { SANITY_DATASET, SANITY_PROJECT_ID } from '@/lib/cms/cms-config';

type SanityImageSource = Parameters<ImageUrlBuilder['image']>[0];

let imageUrlBuilder: ImageUrlBuilder | undefined;

const getImageUrlBuilder = (): ImageUrlBuilder => {
  if (!imageUrlBuilder) {
    imageUrlBuilder = createImageUrlBuilder({
      projectId: SANITY_PROJECT_ID,
      dataset: SANITY_DATASET,
    });
  }

  return imageUrlBuilder;
};

export function urlForImage(source: SanityImageSource): ImageUrlBuilder {
  return getImageUrlBuilder().image(source).auto('format');
}
