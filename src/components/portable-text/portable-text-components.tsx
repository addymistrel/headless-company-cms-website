import type { PortableTextComponents } from 'next-sanity';

import { PortableTextImage } from '@/components/portable-text/portable-text-image';
import { SmartLink } from '@/components/ui/smart-link';

interface ILinkMark {
  readonly href?: string;
}

export const PORTABLE_TEXT_COMPONENTS: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="my-5 leading-8">{children}</p>,
    h2: ({ children }) => (
      <h2 className="mt-12 mb-4 text-2xl font-semibold tracking-tight">{children}</h2>
    ),
    h3: ({ children }) => <h3 className="mt-8 mb-3 text-xl font-semibold">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-4 border-primary pl-4 italic">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="my-5 list-disc space-y-2 pl-6">{children}</ul>,
    number: ({ children }) => <ol className="my-5 list-decimal space-y-2 pl-6">{children}</ol>,
  },
  marks: {
    code: ({ children }) => (
      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">{children}</code>
    ),
    link: ({ children, value }) => (
      <SmartLink
        href={(value as ILinkMark | undefined)?.href ?? ''}
        className="font-medium text-primary underline underline-offset-4"
      >
        {children}
      </SmartLink>
    ),
  },
  types: {
    image: PortableTextImage,
  },
};
