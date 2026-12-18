import Image from 'next/image';
import { IconArrowUpRight } from '@tabler/icons-react';
import { Link } from '~/i18n/navigation';
import { getProjectTypeLabel, type ArchitectureProject } from '~/shared/data/projects';

const projectTones = [
  { card: 'bg-issue-red text-cream', frame: 'bg-ink/15', ring: 'border-cream/20' },
  { card: 'bg-issue-blue text-ink', frame: 'bg-ink/10', ring: 'border-ink/15' },
  { card: 'bg-issue-orange text-ink', frame: 'bg-ink/10', ring: 'border-ink/15' },
  { card: 'bg-cream text-ink', frame: 'bg-ink/10', ring: 'border-ink/10' },
];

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
    <section
      id={id}
      className="not-prose relative scroll-mt-24 overflow-hidden border-t border-cream/10 bg-issue-black text-cream"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-28 h-[24rem] w-[24rem] rounded-full bg-issue-red/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/4 h-[22rem] w-[22rem] rounded-full bg-issue-blue/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2 className="font-heading text-balance text-4xl font-normal leading-[1.02] tracking-[-0.03em] text-cream sm:text-5xl lg:text-6xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/70 md:text-xl">
                {subtitle}
              </p>
            )}
          </div>
          <Link
            href="/portfolio"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-cream/30 px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:border-cream hover:bg-cream hover:text-ink"
          >
            {ctaLabel}
            <IconArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, index) => {
            const tone = projectTones[index % projectTones.length];
            return (
              <Link
                key={project.id}
                href={`/portfolio/${project.id}`}
                className={`group relative flex min-h-[27rem] flex-col overflow-hidden rounded-[1.75rem] p-6 md:min-h-[29rem] md:p-7 ${tone.card}`}
              >
                <span
                  aria-hidden
                  className={`pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border ${tone.ring}`}
                />
                <p className="relative text-xs font-medium opacity-80 sm:text-sm">
                  {getProjectTypeLabel(project.type, locale)}
                </p>
                <h3 className="font-heading relative mt-3 text-2xl font-normal leading-[1.06] tracking-[-0.025em] md:text-[1.7rem]">
                  {project.title}
                </h3>
                <div className="relative mt-auto flex items-end justify-end pt-8">
                  <div
                    className={`aspect-[4/3] w-[94%] overflow-hidden rounded-tl-[5rem] rounded-br-[1.25rem] ${tone.frame}`}
                  >
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      width={720}
                      height={540}
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div className="relative mt-4 flex items-center justify-between gap-3 text-xs opacity-80">
                  <span>{project.location}</span>
                  <span>{project.year}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SelectedProjects;
