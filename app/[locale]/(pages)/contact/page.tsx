import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import LocalePage from '~/components/common/LocalePage';
import EthiopiaMap from '~/components/widgets/EthiopiaMap';
import Features2 from '~/components/widgets/Features2';
import Hero from '~/components/widgets/Hero';
import { getContactDetails, getFeatures2Contact, getHeroContact } from '~/shared/data/pages/contact.data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Header' });
  return { title: t('contact') };
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <LocalePage params={params}>
      {(locale) => (
        <>
          <Hero {...getHeroContact(locale)} />
          <EthiopiaMap {...getContactDetails(locale)} />
          <Features2 {...getFeatures2Contact(locale)} />
        </>
      )}
    </LocalePage>
  );
}
