'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { IconArrowLeft, IconArrowRight, IconSearch } from '@tabler/icons-react';
import { Link } from '~/i18n/navigation';
import {
  getFeaturedProjects,
  getLocalizedProjects,
  getProjectGroupForType,
  getProjectTypeLabel,
  projectGroups,
  type ProjectGroupId,
} from '~/shared/data/projects';

const PAGE_SIZE = 9;

type GroupFilter = 'all' | ProjectGroupId;

export default function PortfolioGrid({ locale = 'en' }: { locale?: string }) {
  const t = useTranslations('Projects');
  const featured = useMemo(() => getFeaturedProjects(locale).slice(0, 4), [locale]);
  const projects = useMemo(() => [...getLocalizedProjects(locale)].reverse(), [locale]);

  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [activeGroup, setActiveGroup] = useState<GroupFilter>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeGroup, query]);

  const groupTiles = useMemo(
    () =>
      projectGroups.map((group) => ({
        ...group,
        project: projects.find((project) => getProjectGroupForType(project.type) === group.id),
      })),
    [projects],
  );

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesGroup = activeGroup === 'all' || getProjectGroupForType(project.type) === activeGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      const typeLabel = getProjectTypeLabel(project.type, locale);
      return `${project.title} ${project.location} ${project.client} ${typeLabel}`
        .toLowerCase()
        .includes(q);
    });
  }, [activeGroup, locale, projects, query]);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;
  const current = featured[featuredIndex];
  const totalFeatured = featured.length;

  const showFeatured = (nextIndex: number) => {
    if (!totalFeatured) return;
    setFeaturedIndex(((nextIndex % totalFeatured) + totalFeatured) % totalFeatured);
  };

  const selectGroup = (group: GroupFilter) => {
    setActiveGroup(group);
    setQuery('');
    window.setTimeout(() => {
      document.getElementById('project-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 md:pt-24 lg:px-8">
        <div className="max-w-4xl">
          <h1 className="font-heading text-balance text-5xl font-normal leading-[1.0] tracking-[-0.035em] text-ink dark:text-cream sm:text-6xl lg:text-7xl">
            {t('title')}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600 dark:text-stone-400 md:text-xl">
            {t('subtitle')}
          </p>
        </div>

        {current && (
          <div className="mt-12 md:mt-16">
            <Link href={`/portfolio/${current.id}`} className="group block">
              <div className="overflow-hidden rounded-[2rem] bg-cream dark:bg-slate-800">
                <Image
                  key={current.id}
                  src={current.coverImage}
                  alt={current.title}
                  width={1400}
                  height={788}
                  className="aspect-[16/9] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.02]"
                  sizes="(max-width: 1280px) 100vw, 1216px"
                  loading="eager"
                  priority
                />
              </div>
            </Link>

            <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-medium text-highlight-700 dark:text-highlight-300">
                  {getProjectTypeLabel(current.type, locale)}
                </p>
                <h2 className="font-heading mt-2 text-3xl font-normal leading-tight tracking-[-0.03em] text-ink dark:text-cream md:text-4xl">
                  <Link href={`/portfolio/${current.id}`} className="transition-colors hover:text-primary-700 dark:hover:text-highlight-300">
                    {current.title}
                  </Link>
                </h2>
                <p className="mt-2 text-base text-stone-600 dark:text-stone-400">
                  {current.location} · {current.year}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="font-heading mr-2 text-lg text-stone-500 dark:text-stone-400" aria-live="polite">
                  {featuredIndex + 1}—{totalFeatured}
                </span>
                <button
                  type="button"
                  onClick={() => showFeatured(featuredIndex - 1)}
                  aria-label={t('previous')}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-primary-700 hover:bg-primary-700 hover:text-cream dark:border-cream/25 dark:text-cream dark:hover:border-highlight-400 dark:hover:bg-highlight-500 dark:hover:text-ink"
                >
                  <IconArrowLeft className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => showFeatured(featuredIndex + 1)}
                  aria-label={t('next')}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-primary-700 hover:bg-primary-700 hover:text-cream dark:border-cream/25 dark:text-cream dark:hover:border-highlight-400 dark:hover:bg-highlight-500 dark:hover:text-ink"
                >
                  <IconArrowRight className="h-5 w-5" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-20 lg:px-8">
        <div className="flex flex-col gap-5 border-t border-ink/15 pt-8 dark:border-cream/15 md:flex-row md:items-center md:justify-between">
          <h2 className="font-heading text-3xl font-normal leading-tight tracking-[-0.03em] text-ink dark:text-cream md:text-4xl">
            {t('exploreHeading')}
          </h2>
          <a
            href="#project-grid"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary-700 hover:text-primary-700 dark:border-cream/25 dark:text-cream dark:hover:border-highlight-300 dark:hover:text-highlight-300"
          >
            {t('viewAll')}
            <span aria-hidden>→</span>
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groupTiles.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => selectGroup(group.id)}
              className="group relative overflow-hidden rounded-[1.75rem] bg-primary-900 text-left"
            >
              {group.project && (
                <Image
                  src={group.project.coverImage}
                  alt={t(`groups.${group.id}`)}
                  width={640}
                  height={800}
                  className="aspect-[4/5] w-full object-cover opacity-90 transition duration-500 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"
              />
              <span className="font-heading absolute bottom-5 left-5 right-5 text-2xl font-normal leading-tight text-cream">
                {t(`groups.${group.id}`)}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section id="project-grid" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
        <div className="flex flex-col gap-6 border-t border-ink/15 pt-10 dark:border-cream/15">
          <div className="max-w-2xl">
            <label htmlFor="project-search" className="sr-only">
              {t('searchLabel')}
            </label>
            <div className="flex items-center gap-3 rounded-full border border-ink/15 bg-white/60 px-5 py-3.5 transition-colors focus-within:border-primary-700 dark:border-cream/20 dark:bg-slate-900/70 dark:focus-within:border-highlight-300">
              <IconSearch className="h-5 w-5 shrink-0 text-stone-500 dark:text-stone-400" aria-hidden />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('searchPlaceholder')}
                className="w-full bg-transparent text-base text-ink outline-none placeholder:text-stone-500 dark:text-cream dark:placeholder:text-stone-400"
              />
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-x-5 gap-y-3"
            role="group"
            aria-label={t('categoriesLabel')}
          >
            <button
              type="button"
              aria-pressed={activeGroup === 'all'}
              onClick={() => setActiveGroup('all')}
              className="inline-flex items-center gap-2.5 text-sm font-medium text-ink/80 transition-colors hover:text-primary-700 dark:text-stone-300 dark:hover:text-highlight-300"
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                  activeGroup === 'all'
                    ? 'border-primary-700 dark:border-highlight-300'
                    : 'border-ink/30 dark:border-cream/30'
                }`}
                aria-hidden
              >
                {activeGroup === 'all' && (
                  <span className="h-2 w-2 rounded-full bg-primary-700 dark:bg-highlight-300" />
                )}
              </span>
              {t('allProjects')}
            </button>
            {projectGroups.map((group) => {
              const active = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveGroup(active ? 'all' : group.id)}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-ink/80 transition-colors hover:text-primary-700 dark:text-stone-300 dark:hover:text-highlight-300"
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                      active ? 'border-primary-700 dark:border-highlight-300' : 'border-ink/30 dark:border-cream/30'
                    }`}
                    aria-hidden
                  >
                    {active && <span className="h-2 w-2 rounded-full bg-primary-700 dark:bg-highlight-300" />}
                  </span>
                  {t(`groups.${group.id}`)}
                </button>
              );
            })}
          </div>
        </div>

        {visibleProjects.length > 0 ? (
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <Link key={project.id} href={`/portfolio/${project.id}`} className="group block">
                <div className="overflow-hidden rounded-[1.5rem] bg-cream dark:bg-slate-800">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    width={720}
                    height={540}
                    className="aspect-[4/3] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="pt-5">
                  <p className="text-sm font-medium text-highlight-700 dark:text-highlight-300">
                    {getProjectTypeLabel(project.type, locale)}
                  </p>
                  <h3 className="font-heading mt-2 text-2xl font-normal leading-tight tracking-tight text-ink transition-colors group-hover:text-primary-700 dark:text-cream dark:group-hover:text-highlight-300">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-500 dark:text-stone-400">
                    {project.location} · {project.year}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-12 border-t border-ink/15 pt-8 text-lg text-stone-600 dark:border-cream/15 dark:text-stone-400">
            {t('empty')}
          </p>
        )}

        {hasMore && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            >
              {t('loadMore')}
            </button>
          </div>
        )}
      </section>
    </>
  );
}
