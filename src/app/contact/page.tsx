import type { Metadata } from 'next';

import { ContactDetails } from '@/components/contact/contact-details';
import { ContactForm } from '@/components/contact/contact-form';
import { PageHeader } from '@/components/ui/page-header';
import { getContactPage } from '@/lib/cms/contact-page';

export async function generateMetadata(): Promise<Metadata> {
  const { intro } = await getContactPage();

  return {
    title: 'Contact',
    description: intro || 'Tell us about your project and we will get back to you.',
  };
}

export default async function ContactPage(): Promise<React.JSX.Element> {
  const contactPage = await getContactPage();

  return (
    <>
      <PageHeader eyebrow="Contact" title={contactPage.title} description={contactPage.intro} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-20 lg:grid-cols-[1fr_1.5fr]">
        <ContactDetails
          email={contactPage.email}
          phone={contactPage.phone}
          address={contactPage.address}
        />
        <ContactForm
          heading={contactPage.formHeading}
          successMessage={contactPage.successMessage}
        />
      </div>
    </>
  );
}
