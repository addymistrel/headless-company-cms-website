import { describe, expect, it } from 'vitest';

import { getImageDimensions } from '@/lib/cms/image-dimensions';

describe('getImageDimensions', () => {
  it('reads width, height and aspect ratio from a Sanity image asset id', () => {
    expect(getImageDimensions('image-abc123-1600x900-jpg')).toEqual({
      width: 1600,
      height: 900,
      aspectRatio: 1600 / 900,
    });
  });

  it('returns null for ids without dimensions', () => {
    expect(getImageDimensions('file-abc123-pdf')).toBeNull();
  });
});
