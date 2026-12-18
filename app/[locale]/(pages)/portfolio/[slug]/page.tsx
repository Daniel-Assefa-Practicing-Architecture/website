import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { IconArrowLeft, IconArrowUpRight, IconMail, IconMapPin, IconPhoneCall } from '@tabler/icons-react';
import { Link } from '~/i18n/navigation';
import {
  architectureProjects,
  findProjectById,
  getProjectCostLabel,
  getProjectTagLabels,
  getProjectTypeLabel,
  getRelatedProjects,
} from '~/shared/data/projects';
import { STUDIO_PHONE_PRIMARY, STUDIO_PHONE_PRIMARY_TEL } from '~/shared/data/studio';

export function generateStaticParams() {
  return architectureProjects.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const project = findProjectById(slug, locale);
  if (!project) {
    return notFound();
  }
  return { title: project.title, description: project.description };
}

async function ProjectBody({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const project = findProjectById(slug, locale);
  if (!project) {
    return notFound();
  }

  const t = await getTranslations({ locale, namespace: 'Projects' });
  const related = getRelatedProjects(project, locale, 3);
  const typeLabel = getProjectTypeLabel(project.type, locale);
  const costLabel = getProjectCostLabel(project.cost, locale);
  const tagLabels = getProjectTagLabels(project.tags ?? [], locale);
  const gallery = (project.images ?? []).filter((image) => image !== project.coverImage);

  return (
    <article className="pb-16 text-ink dark:text-stone-200 md:pb-24">
      <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 md:pt-16 lg:px-8">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 transition-colors hover:text-primary-700 dark:text-stone-400 dark:hover:text-highlight-300"
        >
          <IconArrowLeft className="h-4 w-4" aria-hidden />
          {t('back')}
        </Link>

        <header className="mt-8 md:mt-12">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium">
            <span className="text-highlight-700 dark:text-highlight-300">{typeLabel}</span>
            <span className="text-stone-400" aria-hidden>
              ·
            </span>
            <span className="text-stone-600 dark:text-stone-400">{project.year}</span>
          </div>
          <h1 className="font-heading mt-4 text-balance text-4xl font-normal leading-[1.03] tracking-[-0.035em] text-ink dark:text-cream sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 flex items-center gap-2 text-base text-stone-600 dark:text-stone-400">
            <IconMapPin className="h-5 w-5 shrink-0 text-highlight-600 dark:text-highlight-300" aria-hidden />
            {project.location}
          </p>
        </header>

        <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-cream dark:bg-slate-800">
          <Image
            src={project.coverImage}
            alt={project.title}
            width={1280}
            height={720}
            className="aspect-[16/9] w-full object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
            loading="eager"
            priority
          />
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 md:mt-16">
        <div className="lg:col-span-8">
          <section>
            <h2 className="font-heading text-3xl font-normal leading-tight tracking-[-0.03em] text-ink dark:text-cream">
              {t('overview')}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone-700 dark:text-stone-300">{project.description}</p>
          </section>

          {project.challenges && (
            <section className="mt-12 border-t border-ink/15 pt-10 dark:border-cream/15">
              <h2 className="font-heading text-3xl font-normal leading-tight tracking-[-0.03em] text-ink dark:text-cream">
                {t('challenges')}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-stone-700 dark:text-stone-300">{project.challenges}</p>
            </section>
          )}

          {gallery.length > 0 && (
            <section className="mt-12 border-t border-ink/15 pt-10 dark:border-cream/15">
              <h2 className="font-heading text-3xl font-normal leading-tight tracking-[-0.03em] text-ink dark:text-cream">
                {t('gallery')}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {gallery.map((image, index) => (
                  <div
                    key={`${image}-${index}`}
                    className="overflow-hidden rounded-[1.5rem] bg-cream dark:bg-slate-800"
                  >
                    <Image
                      src={image}
                      alt={`${project.title} — ${t('galleryAlt')} ${index + 1}`}
                      width={720}
                      height={540}
                      className="aspect-[4/3] w-full object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-[1.75rem] border border-ink/10 bg-white/60 p-6 dark:border-white/10 dark:bg-slate-900/70 md:p-8 lg:sticky lg:top-28">
            <h2 className="font-heading text-2xl font-normal leading-tight tracking-tight text-ink dark:text-cream">
              {t('projectDetails')}
            </h2>
            <dl className="mt-6 space-y-5 text-sm">
              <div className="border-t border-ink/10 pt-4 dark:border-white/10">
                <dt className="text-stone-500 dark:text-stone-400">{t('client')}</dt>
                <dd className="mt-1 font-medium text-ink dark:text-cream">{project.client}</dd>
              </div>
              <div className="border-t border-ink/10 pt-4 dark:border-white/10">
                <dt className="text-stone-500 dark:text-stone-400">{t('location')}</dt>
                <dd className="mt-1 font-medium text-ink dark:text-cream">{project.location}</dd>
              </div>
              <div className="border-t border-ink/10 pt-4 dark:border-white/10">
                <dt className="text-stone-500 dark:text-stone-400">{t('year')}</dt>
                <dd className="mt-1 font-medium text-ink dark:text-cream">{project.year}</dd>
              </div>
              <div className="border-t border-ink/10 pt-4 dark:border-white/10">
                <dt className="text-stone-500 dark:text-stone-400">{t('sector')}</dt>
                <dd className="mt-1 font-medium text-ink dark:text-cream">{typeLabel}</dd>
              </div>
              {costLabel && (
                <div className="border-t border-ink/10 pt-4 dark:border-white/10">
                  <dt className="text-stone-500 dark:text-stone-400">{t('cost')}</dt>
                  <dd className="mt-1 font-medium text-ink dark:text-cream">{costLabel}</dd>
                </div>
              )}
              {tagLabels.length > 0 && (
                <div className="border-t border-ink/10 pt-4 dark:border-white/10">
                  <dt className="text-stone-500 dark:text-stone-400">{t('tags')}</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {tagLabels.map((tag, index) => (
                      <span
                        key={`${tag}-${index}`}
                        className="inline-flex items-center rounded-full border border-ink/15 px-3 py-1 text-xs font-medium text-ink/80 dark:border-cream/20 dark:text-stone-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 md:mt-24 lg:px-8">
          <div className="flex items-end justify-between gap-6 border-t border-ink/15 pt-10 dark:border-cream/15">
            <h2 className="font-heading text-3xl font-normal leading-tight tracking-[-0.03em] text-ink dark:text-cream md:text-4xl">
              {t('related')}
            </h2>
            <Link
              href="/portfolio"
              className="hidden items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary-700 hover:text-primary-700 dark:border-cream/25 dark:text-cream dark:hover:border-highlight-300 dark:hover:text-highlight-300 sm:inline-flex"
            >
              {t('viewAll')}
              <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.id} href={`/portfolio/${item.id}`} className="group block">
                <div className="overflow-hidden rounded-[1.5rem] bg-cream dark:bg-slate-800">
                  <Image
                    src={item.coverImage}
                    alt={item.title}
                    width={720}
                    height={540}
                    className="aspect-[4/3] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="pt-4">
                  <p className="text-sm font-medium text-highlight-700 dark:text-highlight-300">
                    {getProjectTypeLabel(item.type, locale)}
                  </p>
                  <h3 className="font-heading mt-1.5 text-xl font-normal leading-tight tracking-tight text-ink transition-colors group-hover:text-primary-700 dark:text-cream dark:group-hover:text-highlight-300">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                    {item.location} · {item.year}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 md:mt-24 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary-900 px-6 py-12 text-cream dark:bg-slate-900 md:px-12 md:py-16 lg:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-highlight-500/15 blur-3xl"
          />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-heading text-balance text-3xl font-normal leading-[1.05] tracking-[-0.03em] text-cream sm:text-4xl md:text-5xl">
                {t('getInTouchTitle')}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/70">{t('getInTouchBody')}</p>
              <p className="mt-5 flex items-center gap-2 text-sm text-cream/60">
                <IconMapPin className="h-4 w-4" aria-hidden />
                {project.location}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              <a
                href="mailto:danassgebbal12@gmail.com"
                className="btn btn-light inline-flex items-center gap-2"
              >
                <IconMail className="h-5 w-5" aria-hidden />
                {t('emailStudio')}
              </a>
              <a
                href={STUDIO_PHONE_PRIMARY_TEL}
                className="btn btn-outline-light inline-flex items-center gap-2"
                aria-label={`${t('callStudio')}: ${STUDIO_PHONE_PRIMARY}`}
              >
                <IconPhoneCall className="h-5 w-5" aria-hidden />
                {t('callStudio')}
              </a>
              <Link
                href="/contact"
                className="btn btn-outline-light inline-flex items-center gap-2"
              >
                {t('contactPage')}
                <IconArrowUpRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}

export default function Page({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-[40vh]" aria-hidden />}>
      <ProjectBody params={params} />
    </Suspense>
  );
}
