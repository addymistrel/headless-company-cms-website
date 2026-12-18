import { Mail, MapPin, Phone, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import type { IContactPage } from '@/types/cms';

type ContactDetailsProps = Pick<IContactPage, 'email' | 'phone' | 'address'>;

interface IContactDetail {
  readonly label: string;
  readonly icon: LucideIcon;
  readonly content: ReactNode;
}

const LINK_CLASS = 'font-medium hover:text-primary';

const toTelHref = (phone: string): string => `tel:${phone.replace(/[^\d+]/g, '')}`;

function buildDetails({ email, phone, address }: ContactDetailsProps): readonly IContactDetail[] {
  const details: IContactDetail[] = [];

  if (email) {
    const content = (
      <a href={`mailto:${email}`} className={LINK_CLASS}>
        {email}
      </a>
    );
    details.push({ label: 'Email', icon: Mail, content });
  }

  if (phone) {
    const content = (
      <a href={toTelHref(phone)} className={LINK_CLASS}>
        {phone}
      </a>
    );
    details.push({ label: 'Phone', icon: Phone, content });
  }

  if (address) {
    const content = <address className="whitespace-pre-line not-italic">{address}</address>;
    details.push({ label: 'Address', icon: MapPin, content });
  }

  return details;
}

export function ContactDetails(props: ContactDetailsProps): React.JSX.Element | null {
  const details = buildDetails(props);

  if (details.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="contact-details-heading" className="space-y-6">
      <h2 id="contact-details-heading" className="text-2xl font-semibold tracking-tight">
        Contact details
      </h2>
      <dl className="space-y-5">
        {details.map(({ label, icon: Icon, content }) => (
          <div key={label} className="flex gap-4">
            <Icon className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd>{content}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
