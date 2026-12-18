import type { Metadata } from 'next';
import LocalePage from '~/components/common/LocalePage';
import Team from '~/components/widgets/Team';
import { getHeroAbout, getTeamAbout } from '~/shared/data/pages/about.data';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = getHeroAbout(locale).title;
  return { title: typeof title === 'string' ? title : 'About' };
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <LocalePage params={params}>
      {(locale) => {
        const hero = getHeroAbout(locale);
        return (
          <>
            <section className="mx-auto max-w-7xl px-4 pb-4 pt-16 sm:px-6 md:pt-24 lg:px-8">
              <div className="max-w-4xl">
                <h1 className="font-heading text-balance text-5xl font-normal leading-[1.0] tracking-[-0.035em] text-ink dark:text-cream sm:text-6xl lg:text-7xl">
                  {hero.title}
                </h1>
                {hero.subtitle && (
                  <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600 dark:text-stone-400 md:text-xl">
                    {hero.subtitle}
                  </p>
                )}
              </div>
            </section>
            <Team {...getTeamAbout(locale)} />
          </>
        );
      }}
    </LocalePage>
  );
}
