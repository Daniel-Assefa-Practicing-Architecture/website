import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import LocalePage from '~/components/common/LocalePage';
import CallToAction from '~/components/widgets/CallToAction';
import SelectedProjects from '~/components/widgets/SelectedProjects';
import ServicesExplorer from '~/components/widgets/ServicesExplorer';
import { getSelectedProjectsHome } from '~/shared/data/pages/home.data';
import { getCallToActionServices, getServicesContent } from '~/shared/data/pages/services.data';

const bandTones = [
  { card: 'bg-issue-red text-cream', circle: 'bg-white/10', ring: 'border-cream/20' },
  { card: 'bg-issue-blue text-ink', circle: 'bg-ink/10', ring: 'border-ink/15' },
  { card: 'bg-issue-orange text-ink', circle: 'bg-ink/10', ring: 'border-ink/15' },
];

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

            <section className="not-prose relative overflow-hidden bg-issue-black text-cream">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full bg-issue-blue/15 blur-3xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-32 left-1/4 h-[22rem] w-[22rem] rounded-full bg-issue-orange/10 blur-3xl"
              />
              <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8 lg:py-28">
                <div className="max-w-3xl">
                  <p className="text-sm font-semibold text-issue-orange">{band.label}</p>
                  <h2 className="font-heading mt-4 text-balance text-4xl font-normal leading-[1.02] tracking-[-0.03em] text-cream sm:text-5xl lg:text-6xl">
                    {band.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/70">{band.subtitle}</p>
                </div>
                <div className="mt-12 grid gap-4 md:grid-cols-3">
                  {band.items.map((item, index) => {
                    const tone = bandTones[index % bandTones.length];
                    return (
                      <article
                        key={`service-band-${index}`}
                        className={`relative flex min-h-[19rem] flex-col overflow-hidden rounded-[1.75rem] p-7 md:min-h-[22rem] md:p-8 ${tone.card}`}
                      >
                        <span
                          aria-hidden
                          className={`pointer-events-none absolute -bottom-24 -right-16 h-60 w-60 rounded-full ${tone.circle}`}
                        />
                        <span
                          aria-hidden
                          className={`pointer-events-none absolute -bottom-8 -right-2 h-32 w-32 rounded-full border ${tone.ring}`}
                        />
                        <span className="font-heading relative text-sm opacity-75">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-heading relative mt-6 text-3xl font-normal leading-[1.05] tracking-[-0.025em] md:text-[2.1rem]">
                          {item.title}
                        </h3>
                        <p className="relative mt-4 text-base leading-relaxed opacity-80">{item.description}</p>
                      </article>
                    );
                  })}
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
