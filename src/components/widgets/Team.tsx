import Image from 'next/image';
import { TeamProps } from '~/shared/types';
import Headline from '../common/Headline';
import WidgetWrapper from '../common/WidgetWrapper';

const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

const placeholderTones = [
  'bg-issue-blue text-ink',
  'bg-issue-orange text-ink',
  'bg-issue-red text-cream',
  'bg-primary-700 text-cream',
];

const Team = ({ header, teams, id, hasBackground = false }: TeamProps) => (
  <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="max-w-7xl">
    {header && (
      <Headline
        header={header}
        titleClass="text-3xl sm:text-4xl lg:text-5xl"
        subtitleClass="text-base md:text-lg"
      />
    )}
    <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {teams.map(({ name, occupation, bio, image }, index) => (
        <article key={`item-team-${index}`} className="group">
          {image ? (
            <div className="mb-6 overflow-hidden rounded-[1.75rem] bg-cream dark:bg-slate-800">
              <Image
                src={image.src}
                width={720}
                height={900}
                alt={image.alt}
                className="aspect-[4/5] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>
          ) : (
            <div
              aria-hidden
              className={`relative mb-6 flex aspect-[4/5] w-full items-end overflow-hidden rounded-[1.75rem] p-6 ${
                placeholderTones[(index - 1 + placeholderTones.length) % placeholderTones.length]
              }`}
            >
              <svg
                aria-hidden
                viewBox="0 0 400 500"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
              >
                <circle cx="330" cy="110" r="180" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="330" cy="110" r="118" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M-40 440 L440 210" stroke="currentColor" strokeWidth="1" />
                <path d="M-40 300 L440 70" stroke="currentColor" strokeWidth="1" />
              </svg>
              <span className="font-heading relative text-7xl font-normal leading-none tracking-[-0.04em] md:text-8xl">
                {getInitials(name)}
              </span>
            </div>
          )}
          <h3 className="font-heading text-2xl font-normal leading-tight tracking-tight text-ink dark:text-cream md:text-[1.65rem]">
            {name}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-highlight-700 dark:text-highlight-300">{occupation}</p>
          {bio && <p className="mt-3 max-w-md text-base leading-relaxed text-stone-600 dark:text-stone-400">{bio}</p>}
        </article>
      ))}
    </div>
  </WidgetWrapper>
);

export default Team;
