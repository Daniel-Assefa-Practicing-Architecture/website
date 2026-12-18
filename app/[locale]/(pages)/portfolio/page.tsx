import type { Metadata } from 'next';
import LocalePage from '~/components/common/LocalePage';
import Headline from '~/components/common/Headline';
import WidgetWrapper from '~/components/common/WidgetWrapper';
import PortfolioGrid from '~/components/widgets/PortfolioGrid';
import amCopy from '~/shared/data/copy-am.json';
import { pick } from '~/shared/data/locale';

export const metadata: Metadata = {
  title: 'Portfolio',
};

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <LocalePage params={params}>
      {(locale) => (
        <>
          <WidgetWrapper
            id="portfolio-hero"
            containerClass="max-w-7xl pt-16 pb-8 md:pt-24 md:pb-10 lg:pt-28"
          >
            <Headline
              containerClass="mb-0 max-w-4xl"
              titleClass="text-5xl sm:text-6xl lg:text-7xl"
              subtitleClass="text-left ml-0 max-w-2xl"
              header={{
                position: 'left',
                title: pick(locale, 'Daniel Assefa Building Consultant', amCopy.portfolioTitle),
                subtitle: pick(
                  locale,
                  'Housing, churches, hospitals, schools, and civic work across Ethiopia.',
                  amCopy.portfolioSubtitle,
                ),
              }}
            />
          </WidgetWrapper>
          <PortfolioGrid locale={locale} />
        </>
      )}
    </LocalePage>
  );
}
