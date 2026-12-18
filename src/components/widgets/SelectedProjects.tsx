import Image from 'next/image';
import { IconArrowUpRight } from '@tabler/icons-react';
import { Link } from '~/i18n/navigation';
import { getProjectTypeLabel, type ArchitectureProject } from '~/shared/data/projects';

type SelectedProjectsProps = {
  locale: string;
  title: string;
  subtitle?: string;
  ctaLabel: string;
  projects: ArchitectureProject[];
  id?: string;
};

const SelectedProjects = ({
  locale,
  title,
  subtitle,
  ctaLabel,
  projects,
  id = 'selected-projects',
}: SelectedProjectsProps) => {
  if (!projects.length) return null;

  return (
    <section id={id} className="not-prose scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2 className="font-heading text-balance text-3xl font-normal leading-[1.05] tracking-[-0.03em] text-ink dark:text-cream sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600 dark:text-stone-400">
                {subtitle}
              </p>
            )}
          </div>
          <Link
            href="/portfolio"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary-700 hover:text-primary-700 dark:border-cream/25 dark:text-cream dark:hover:border-highlight-300 dark:hover:text-highlight-300"
          >
            {ctaLabel}
            <IconArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {projects.map((project) => (
            <Link key={project.id} href={`/portfolio/${project.id}`} className="group block">
              <div className="overflow-hidden rounded-[1.5rem] bg-cream dark:bg-slate-800 sm:rounded-[1.75rem]">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  width={720}
                  height={900}
                  className="aspect-[4/5] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="pt-4">
                <p className="flex items-center gap-2 text-xs font-medium text-highlight-700 dark:text-highlight-300 sm:text-sm">
                  <span
                    aria-hidden
                    className={`h-2 w-2 rounded-full ${
                      ['bg-issue-red', 'bg-issue-blue', 'bg-issue-orange', 'bg-primary-600'][
                        Number(project.id) % 4
                      ]
                    }`}
                  />
                  {getProjectTypeLabel(project.type, locale)}
                </p>
                <h3 className="font-heading mt-1.5 text-xl font-normal leading-tight tracking-tight text-ink transition-colors group-hover:text-primary-700 dark:text-cream dark:group-hover:text-highlight-300 sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm text-stone-500 dark:text-stone-400">
                  {project.location} · {project.year}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedProjects;
