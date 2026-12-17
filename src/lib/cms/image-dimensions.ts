export interface IImageDimensions {
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: number;
}

const ASSET_DIMENSIONS_PATTERN = /-(\d+)x(\d+)-[a-z0-9]+$/i;

export function getImageDimensions(assetRef: string): IImageDimensions | null {
  const match = ASSET_DIMENSIONS_PATTERN.exec(assetRef);

  if (!match) {
    return null;
  }

  const width = Number(match[1]);
  const height = Number(match[2]);

  return { width, height, aspectRatio: width / height };
}
