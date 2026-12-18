'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { IconArrowUpRight, IconSearch } from '@tabler/icons-react';
import { Link } from '~/i18n/navigation';
import { getServicesContent } from '~/shared/data/pages/services.data';

const categoryDotTones = ['bg-issue-blue', 'bg-issue-orange', 'bg-issue-red', 'bg-primary-600'];

export default function ServicesExplorer({ locale = 'en' }: { locale?: string }) {
  const t = useTranslations('Services');
  const content = useMemo(() => getServicesContent(locale), [locale]);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return content.categories
      .filter((category) => activeCategory === 'all' || category.id === activeCategory)
      .map((category) => ({
        ...category,
        items: q
          ? category.items.filter((item) =>
              `${item.title} ${item.description}`.toLowerCase().includes(q),
            )
          : category.items,
      }))
      .filter((category) => category.items.length > 0);
  }, [activeCategory, content.categories, query]);

  const categories = content.categories;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 md:pb-24 md:pt-24 lg:px-8">
      <div className="max-w-4xl">
        <h1 className="font-heading text-balance text-5xl font-normal leading-[1.0] tracking-[-0.035em] text-ink dark:text-cream sm:text-6xl lg:text-7xl">
          {t('heroTitle')}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600 dark:text-stone-400 md:text-xl">
          {t('heroSubtitle')}
        </p>
      </div>

      <div className="mt-10 max-w-2xl">
        <label htmlFor="service-search" className="sr-only">
          {t('searchLabel')}
        </label>
        <div className="flex items-center gap-3 rounded-full border border-ink/15 bg-white/60 px-5 py-3.5 transition-colors focus-within:border-primary-700 dark:border-cream/20 dark:bg-slate-900/70 dark:focus-within:border-highlight-300">
          <IconSearch className="h-5 w-5 shrink-0 text-stone-500 dark:text-stone-400" aria-hidden />
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-stone-500 dark:text-cream dark:placeholder:text-stone-400"
          />
        </div>
      </div>

      <div
        className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"
        role="group"
        aria-label={t('categoriesLabel')}
      >
        <button
          type="button"
          aria-pressed={activeCategory === 'all'}
          onClick={() => setActiveCategory('all')}
          className="inline-flex items-center gap-2.5 text-sm font-medium text-ink/80 transition-colors hover:text-primary-700 dark:text-stone-300 dark:hover:text-highlight-300"
        >
          <span
            className={`flex h-4 w-4 items-center justify-center rounded-full border ${
              activeCategory === 'all'
                ? 'border-primary-700 dark:border-highlight-300'
                : 'border-ink/30 dark:border-cream/30'
            }`}
            aria-hidden
          >
            {activeCategory === 'all' && (
              <span className="h-2 w-2 rounded-full bg-primary-700 dark:bg-highlight-300" />
            )}
          </span>
          {t('all')}
        </button>
        {categories.map((category) => {
          const active = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveCategory(active ? 'all' : category.id)}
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
              {category.title}
            </button>
          );
        })}
      </div>

      <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
        {filteredCategories.map((category, categoryIndex) => (
          <section key={category.id} id={`service-category-${category.id}`} className="scroll-mt-28">
            <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
              <div className="md:col-span-8">
                <p className="flex items-center gap-2.5 text-sm font-semibold text-highlight-700 dark:text-highlight-300">
                  <span
                    aria-hidden
                    className={`h-2.5 w-2.5 rounded-full ${categoryDotTones[categoryIndex % categoryDotTones.length]}`}
                  />
                  {category.title}
                </p>
                <h2 className="font-heading mt-3 max-w-4xl text-balance text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-ink dark:text-cream md:text-4xl lg:text-[2.65rem]">
                  {category.lead}
                </h2>
              </div>
              {activeCategory === 'all' && (
                <div className="md:col-span-4 md:justify-self-end">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory(category.id);
                      setQuery('');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary-700 hover:text-primary-700 dark:border-cream/25 dark:text-cream dark:hover:border-highlight-300 dark:hover:text-highlight-300"
                  >
                    {t('viewAll')} {category.title}
                    <span aria-hidden>→</span>
                  </button>
                </div>
              )}
            </div>

            <div className="mt-10 border-t border-ink/15 dark:border-cream/15">
              {category.items.map((item) => (
                <article
                  key={item.id}
                  className="flex items-start justify-between gap-6 border-b border-ink/15 py-7 dark:border-cream/15 md:gap-10 md:py-8"
                >
                  <div>
                    <h3 className="font-heading text-2xl font-normal leading-tight tracking-[-0.025em] text-ink dark:text-cream md:text-[1.75rem]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-stone-400">
                      {item.description}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    aria-label={`${t('discussAria')}: ${item.title}`}
                    className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-primary-700 hover:bg-primary-700 hover:text-cream dark:border-cream/25 dark:text-cream dark:hover:border-highlight-400 dark:hover:bg-highlight-500 dark:hover:text-ink"
                  >
                    <IconArrowUpRight className="h-5 w-5" aria-hidden />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <p className="mt-14 border-t border-ink/15 pt-8 text-lg text-stone-600 dark:border-cream/15 dark:text-stone-400">
          {t('empty')}
        </p>
      )}
    </section>
  );
}
