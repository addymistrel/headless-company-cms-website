import { getSiteSettings } from '@/lib/cms/site-settings';

export default async function HomePage(): Promise<React.JSX.Element> {
  const { companyName, description } = await getSiteSettings();

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">{companyName}</h1>
      <p className="text-lg text-muted-foreground">{description}</p>
    </section>
  );
}
