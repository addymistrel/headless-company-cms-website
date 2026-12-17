import { PortableText } from 'next-sanity';

import { PORTABLE_TEXT_COMPONENTS } from '@/components/portable-text/portable-text-components';
import type { PortableTextContent as PortableTextValue } from '@/types/cms';

interface IPortableTextContentProps {
  readonly value: PortableTextValue;
}

export function PortableTextContent({ value }: IPortableTextContentProps): React.JSX.Element {
  return (
    <div className="text-lg text-foreground/90">
      <PortableText value={[...value]} components={PORTABLE_TEXT_COMPONENTS} />
    </div>
  );
}
