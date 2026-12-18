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

const Team = ({ header, teams, id, hasBackground = false }: TeamProps) => (
  <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="max-w-7xl">
    {header && (
      <Headline
        header={header}
        titleClass="text-3xl sm:text-4xl lg:text-5xl"
        subtitleClass="text-base md:text-lg"
      />
    )}
    <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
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
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                loading="lazy"
                decoding="async"
              />
            </div>
          ) : (
            <div
              aria-hidden
              className="mb-6 flex aspect-[4/5] w-full items-center justify-center rounded-[1.75rem] bg-cream font-heading text-6xl text-primary-700 dark:bg-slate-800 dark:text-cream"
            >
              {getInitials(name)}
            </div>
          )}
          <h3 className="font-heading text-2xl font-normal leading-tight tracking-tight text-ink dark:text-cream md:text-[1.75rem]">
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
