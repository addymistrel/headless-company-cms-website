export interface ISanityImage {
  readonly _type: 'image';
  readonly asset: {
    readonly _ref: string;
    readonly _type: 'reference';
  };
  readonly alt?: string;
  readonly hotspot?: {
    readonly x: number;
    readonly y: number;
    readonly height: number;
    readonly width: number;
  };
  readonly crop?: {
    readonly top: number;
    readonly bottom: number;
    readonly left: number;
    readonly right: number;
  };
}

export interface ISiteSettings {
  readonly companyName: string;
  readonly description: string;
  readonly footerText: string;
  readonly logo: ISanityImage | null;
}
