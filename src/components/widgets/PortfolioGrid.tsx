'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import amCopy from '~/shared/data/copy-am.json';
import {
  getLocalizedProjects,
  projectTypes,
  type ArchitectureProject,
} from '~/shared/data/projects';

const PAGE_SIZE = 9;

const typeLabelsEn: Record<string, string> = {
  all: 'All',
  Apartment: 'Apartment',
  Assembly: 'Assembly Hall',
  Church: 'Church',
  Clinic: 'Clinic',
  Fuel: 'Fuel Station',
  Hospital: 'Hospital',
  Hotel: 'Hotel',
  Library: 'Library',
  'mixed-use': 'Mixed Use',
  'Mmixed-use': 'Mixed Use',
  Museum: 'Museum',
  Office: 'Office',
  Residential: 'Residential',
  School: 'School',
};

const typeLabelsAm: Record<string, string> = {
  all: amCopy.all,
  Apartment: 'አፓርታማ',
  Assembly: 'የስብሰባ አዳራሽ',
  Church: 'ቤተ ክርስቲያን',
  Clinic: 'ክሊኒክ',
  Fuel: 'የነዳጅ ጣቢያ',
  Hospital: 'ሆስፒታል',
  Hotel: 'ሆቴል',
  Library: 'ቤተ መጻሕፍት',
  'mixed-use': 'ድብልቅ አጠቃቀም',
  'Mmixed-use': 'ድብልቅ አጠቃቀም',
  Museum: 'ሙዚየም',
  Office: 'ቢሮ',
  Residential: 'መኖሪያ',
  School: 'ትምህርት ቤት',
};

function normalizeType(type: string) {
  return type.toLowerCase().replace(/^m+ixed/, 'mixed').replace(/\s+/g, '-');
}

function typeLabel(type: string, labels: Record<string, string>) {
  return labels[type] ?? labels[normalizeType(type)] ?? type;
}

export default function PortfolioGrid({ locale = 'en' }: { locale?: string }) {
  const isAm = locale === 'am';
  const typeLabels = isAm ? typeLabelsAm : typeLabelsEn;
  const projects = useMemo(() => getLocalizedProjects(locale), [locale]);
  const [active, setActive] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<ArchitectureProject | null>(null);
  const filters = ['all', ...projectTypes];

  const filtered = useMemo(() => {
    if (active === 'all') return projects;
    return projects.filter((project) => normalizeType(project.type) === normalizeType(active));
  }, [active, projects]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [active]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
      <div className="mb-10 flex flex-wrap gap-2 md:mb-14">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              active === filter
                ? 'border-primary-700 bg-primary-700 text-cream'
                : 'border-ink/15 text-ink/70 hover:border-primary-700 hover:text-primary-700 dark:border-cream/20 dark:text-cream/70 dark:hover:border-highlight-300 dark:hover:text-highlight-300'
            }`}
          >
            {typeLabels[filter] ?? filter}
          </button>
        ))}
      </div>

      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setSelected(project)}
            className="group block text-left"
          >
            <div className="overflow-hidden rounded-[1.5rem] bg-cream dark:bg-slate-800">
              <Image
                src={project.coverImage}
                alt={project.title}
                width={720}
                height={540}
                className="aspect-[4/3] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="pt-5">
              <p className="text-xs font-medium tracking-wide text-highlight-700 dark:text-highlight-300">
                {typeLabel(project.type, typeLabels)}
              </p>
              <h3 className="font-heading mt-2 text-2xl font-normal leading-tight tracking-tight text-ink transition-colors group-hover:text-primary-700 dark:text-cream dark:group-hover:text-highlight-300">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-stone-500 dark:text-stone-400">
                {project.location} · {project.year}
              </p>
            </div>
          </button>
        ))}
      </div>

      {hasMore && (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
          >
            {isAm ? amCopy.loadMore : 'Load more'}
          </button>
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-950/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-paper p-5 text-ink dark:bg-slate-900 dark:text-cream md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={selected.coverImage}
              alt={selected.title}
              width={960}
              height={540}
              className="mb-6 aspect-[16/9] w-full rounded-2xl bg-cream object-cover dark:bg-slate-800"
              loading="eager"
            />
            <p className="text-xs font-medium tracking-wide text-highlight-700 dark:text-highlight-300">
              {typeLabel(selected.type, typeLabels)}
            </p>
            <h3 className="font-heading mt-2 text-3xl font-normal leading-tight tracking-tight md:text-4xl">
              {selected.title}
            </h3>
            <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
              {selected.client} · {selected.location} · {selected.year}
            </p>
            <p className="mt-5 leading-relaxed text-stone-700 dark:text-stone-300">{selected.description}</p>
            <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              <strong className="font-semibold text-ink dark:text-cream">
                {isAm ? amCopy.fetanoch : 'Challenges'}:
              </strong>{' '}
              {selected.challenges}
            </p>
            <button type="button" className="btn btn-primary mt-8" onClick={() => setSelected(null)}>
              {isAm ? amCopy.ziga : 'Close'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
