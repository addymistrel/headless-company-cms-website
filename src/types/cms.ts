import type { PortableTextBlock } from 'next-sanity';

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

export type Currency = 'USD' | 'EUR' | 'GBP' | 'INR';

export type PriceUnit = 'project' | 'month' | 'hour';

export interface IServicePrice {
  readonly amount: number;
  readonly currency: Currency;
  readonly unit: PriceUnit;
}

export interface IService {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly price: IServicePrice;
  readonly image: ISanityImage | null;
  readonly isHighlighted: boolean;
}

export interface IAboutPage {
  readonly title: string;
  readonly intro: string;
  readonly mission: string;
  readonly vision: string;
  readonly teamHeading: string;
}

export interface ITeamMember {
  readonly id: string;
  readonly name: string;
  readonly designation: string;
  readonly bio: string;
  readonly expertise: readonly string[];
  readonly photo: ISanityImage | null;
}

export interface IBlogAuthor {
  readonly id: string;
  readonly name: string;
  readonly photo: ISanityImage | null;
}

export interface IBlogPostSummary {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly publishedAt: string;
  readonly excerpt: string;
  readonly image: ISanityImage | null;
  readonly author: IBlogAuthor | null;
}

export interface IPortableTextImage extends ISanityImage {
  readonly _key: string;
}

export type PortableTextContent = readonly (PortableTextBlock | IPortableTextImage)[];

export interface IBlogPostAuthor extends IBlogAuthor {
  readonly designation: string;
}

export interface IBlogPost extends Omit<IBlogPostSummary, 'author'> {
  readonly author: IBlogPostAuthor | null;
  readonly body: PortableTextContent;
}

export interface ICallToAction {
  readonly label: string;
  readonly href: string;
}

export interface IHomePage {
  readonly heroTitle: string;
  readonly heroSubtitle: string;
  readonly primaryCta: ICallToAction | null;
  readonly secondaryCta: ICallToAction | null;
  readonly heroImage: ISanityImage | null;
  readonly servicesHeading: string;
  readonly postsHeading: string;
}

export interface IContactPage {
  readonly title: string;
  readonly intro: string;
  readonly email: string;
  readonly phone: string;
  readonly address: string;
  readonly formHeading: string;
  readonly successMessage: string;
}

export interface IContactMessageReceipt {
  readonly id: string;
  readonly submittedAt: string;
}
