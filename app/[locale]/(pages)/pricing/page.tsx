import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import LocalePage from '~/components/common/LocalePage';
import Hero from '~/components/widgets/Hero';
import Pricing from '~/components/widgets/Pricing';
import FAQs3 from '~/components/widgets/FAQs3';
import { getFaqs3Pricing, getHeroPricing, getPricingPricing } from '~/shared/data/pages/pricing.data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Header' });
  return { title: t('pricing') };
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <LocalePage params={params}>
      {(locale) => (
        <>
          <Hero {...getHeroPricing(locale)} />
          <Pricing {...getPricingPricing(locale)} />
          <FAQs3 {...getFaqs3Pricing(locale)} />
        </>
      )}
    </LocalePage>
  );
}
