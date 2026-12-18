import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import LocalePage from '~/components/common/LocalePage';
import CallToAction from '~/components/widgets/CallToAction';
import FAQs2 from '~/components/widgets/FAQs2';
import Hero from '~/components/widgets/Hero';
import { getCallToActionFaqs, getFaqs4Faqs, getHeroFaqs } from '~/shared/data/pages/faqs.data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Header' });
  return { title: t('faqs') };
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <LocalePage params={params}>
      {(locale) => (
        <>
          <Hero {...getHeroFaqs(locale)} />
          <FAQs2 {...getFaqs4Faqs(locale)} />
          <CallToAction {...getCallToActionFaqs(locale)} />
        </>
      )}
    </LocalePage>
  );
}
