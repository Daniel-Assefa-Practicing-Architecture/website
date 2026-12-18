import Image from 'next/image';
import { twMerge } from 'tailwind-merge';
import { Team } from '~/shared/types';

const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

const ItemTeam = ({
  name,
  occupation,
  bio,
  image,
  items,
  containerClass,
  imageClass,
  panelClass,
  nameClass,
  occupationClass,
  itemsClass,
}: Team) => {
  return (
    <div className={twMerge('flex h-full flex-col', containerClass)}>
      {image ? (
        <Image
          src={image.src}
          width={240}
          height={320}
          alt={image.alt}
          className={twMerge('mb-6 h-16 w-16 shrink-0 rounded-full object-cover', imageClass)}
        />
      ) : (
        <div
          aria-hidden
          className={twMerge(
            'mb-6 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary-900 font-heading text-2xl text-cream dark:bg-primary-700',
            imageClass,
          )}
        >
          {getInitials(name)}
        </div>
      )}
      <div className={twMerge('flex flex-1 flex-col', panelClass)}>
        <h3 className={twMerge('font-heading text-2xl font-normal leading-tight tracking-tight text-ink dark:text-cream', nameClass)}>
          {name}
        </h3>
        <p className={twMerge('mt-1.5 text-sm font-medium text-primary-700 dark:text-highlight-300', occupationClass)}>
          {occupation}
        </p>
        {bio && <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{bio}</p>}
        {items && items.length > 0 && (
          <ul className={twMerge('mt-auto flex gap-2 pt-5', itemsClass)}>
            {items.map(
              ({ title, href, icon: Icon }, index2) =>
                Icon &&
                href && (
                  <li key={`team-${index2}`}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={title as string}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-primary-700 transition-colors hover:border-primary-700 hover:bg-primary-700 hover:text-cream dark:border-white/15 dark:text-highlight-300 dark:hover:bg-highlight-500 dark:hover:text-ink"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                ),
            )}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ItemTeam;
