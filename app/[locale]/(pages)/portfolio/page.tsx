import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import LocalePage from '~/components/common/LocalePage';
import PortfolioGrid from '~/components/widgets/PortfolioGrid';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Header' });
  return { title: t('portfolio') };
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <LocalePage params={params}>
      {(locale) => <PortfolioGrid locale={locale} />}
    </LocalePage>
  );
}
