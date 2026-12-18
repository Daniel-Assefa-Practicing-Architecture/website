import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import LocalePage from '~/components/common/LocalePage';
import CallToAction from '~/components/widgets/CallToAction';
import SelectedProjects from '~/components/widgets/SelectedProjects';
import ServicesExplorer from '~/components/widgets/ServicesExplorer';
import { getSelectedProjectsHome } from '~/shared/data/pages/home.data';
import { getCallToActionServices, getServicesContent } from '~/shared/data/pages/services.data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Header' });
  return { title: t('services') };
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <LocalePage params={params}>
      {(locale) => {
        const { band } = getServicesContent(locale);
        return (
          <>
            <ServicesExplorer locale={locale} />

            <section className="not-prose relative overflow-hidden bg-primary-900 text-cream dark:bg-slate-950">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full bg-highlight-500/10 blur-3xl"
              />
              <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8 lg:py-28">
                <div className="max-w-3xl">
                  <p className="text-sm font-semibold text-highlight-300">{band.label}</p>
                  <h2 className="font-heading mt-4 text-balance text-3xl font-normal leading-[1.05] tracking-[-0.03em] text-cream sm:text-4xl lg:text-5xl">
                    {band.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/70">{band.subtitle}</p>
                </div>
                <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
                  {band.items.map((item, index) => (
                    <article key={`service-band-${index}`} className="border-t border-cream/20 pt-6">
                      <span className="font-heading text-sm text-highlight-300">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-heading mt-4 text-2xl font-normal leading-tight text-cream">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-cream/70">{item.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <SelectedProjects locale={locale} id="services-selected-projects" {...getSelectedProjectsHome(locale)} />

            <CallToAction {...getCallToActionServices(locale)} />
          </>
        );
      }}
    </LocalePage>
  );
}
