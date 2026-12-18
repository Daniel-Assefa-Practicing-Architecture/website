'use client';

import { useTranslations } from 'next-intl';
import { STUDIO_MAP_EMBED, STUDIO_MAP_LINK } from '~/shared/data/studio';

type EthiopiaMapProps = {
  title?: string;
  subtitle?: string;
  addressLines?: string[];
  visitLabel?: string;
  mapTitle?: string;
  mapEmbedUrl?: string;
  mapLinkUrl?: string;
};

/** Map embed for the Addis Ababa studio near Bole Michael Church. */
const EthiopiaMap = ({
  title = 'Studio location',
  subtitle = 'Near Bole Michael Church, in front of the ring road, Addis Ababa, Ethiopia',
  addressLines = ['Near Bole Michael Church, in front of the ring road', 'Addis Ababa, Ethiopia'],
  mapTitle = 'Map of the studio near Bole Michael Church',
  mapEmbedUrl = STUDIO_MAP_EMBED,
  mapLinkUrl = STUDIO_MAP_LINK,
}: EthiopiaMapProps) => {
  const t = useTranslations('Common');

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="max-w-xl lg:col-span-4">
          <h2 className="font-heading text-balance text-3xl font-normal leading-[1.05] tracking-[-0.03em] text-ink dark:text-cream sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-stone-600 dark:text-stone-400">{subtitle}</p>
          <ul className="mt-6 space-y-2 text-stone-700 dark:text-stone-300">
            {addressLines.map((line) => (
              <li key={line} className="border-t border-ink/10 pt-2 text-sm dark:border-cream/10">
                {line}
              </li>
            ))}
          </ul>
          <a
            href={mapLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center text-sm font-semibold text-primary-700 underline decoration-terracotta decoration-2 underline-offset-4 transition-colors hover:text-highlight-700 dark:text-highlight-300"
          >
            {t('openMap')}
          </a>
        </div>
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-cream dark:border-white/10 dark:bg-slate-800">
            <iframe
              title={mapTitle}
              src={mapEmbedUrl}
              className="h-[min(70vh,34rem)] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EthiopiaMap;
