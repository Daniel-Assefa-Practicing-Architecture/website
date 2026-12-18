import { FeaturesProps } from '~/shared/types';
import WidgetWrapper from '../common/WidgetWrapper';

const valueTones = [
  'bg-issue-red text-cream',
  'bg-issue-blue text-ink',
  'bg-issue-orange text-ink',
  'bg-primary-600 text-cream',
];

const valueCircleTones = ['bg-white/10', 'bg-ink/10', 'bg-ink/10', 'bg-cream/10'];

const Features4 = ({ header, items, id, hasBackground = false }: FeaturesProps) => (
  <WidgetWrapper id={id || ''} hasBackground={hasBackground} containerClass="max-w-7xl">
    <div className="not-prose relative overflow-hidden rounded-[2rem] bg-issue-black px-5 py-12 text-cream sm:px-8 sm:py-14 md:rounded-[2.5rem] md:px-12 md:py-16 lg:px-14">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-issue-blue/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-issue-red/20 blur-3xl"
      />

      {(header?.title || header?.subtitle) && (
        <div className="relative max-w-3xl">
          {header.title && (
            <h2 className="font-heading text-balance text-4xl font-normal leading-[1.02] tracking-[-0.03em] text-cream sm:text-5xl lg:text-6xl">
              {header.title}
            </h2>
          )}
          {header.subtitle && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/70 md:text-xl">
              {header.subtitle}
            </p>
          )}
        </div>
      )}

      {items && items.length > 0 && (
        <div className="relative mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {items.map(({ title, description, icon: Icon }, index) => (
            <article
              key={`value-${index}`}
              className={`relative flex min-h-[19rem] flex-col overflow-hidden rounded-[1.75rem] p-6 md:min-h-[21rem] md:p-7 ${
                valueTones[index % valueTones.length]
              }`}
            >
              <span
                aria-hidden
                className={`pointer-events-none absolute -bottom-24 -right-16 h-56 w-56 rounded-full ${
                  valueCircleTones[index % valueCircleTones.length]
                }`}
              />
              <span
                aria-hidden
                className={`pointer-events-none absolute -bottom-10 -right-2 h-32 w-32 rounded-full border ${
                  index % valueTones.length === 0 || index % valueTones.length === 3
                    ? 'border-cream/20'
                    : 'border-ink/15'
                }`}
              />
              {Icon && <Icon className="relative h-8 w-8 opacity-80" stroke={1.5} aria-hidden />}
              <div className="relative mt-auto pt-14">
                {title && (
                  <h3 className="font-heading text-2xl font-normal leading-[1.08] tracking-[-0.025em] md:text-[1.85rem]">
                    {title}
                  </h3>
                )}
                {description && (
                  <p className="mt-3 text-sm leading-relaxed opacity-80 md:text-base">{description}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  </WidgetWrapper>
);

export default Features4;
