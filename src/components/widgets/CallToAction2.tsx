import { IconArrowUpRight } from '@tabler/icons-react';
import { Link } from '~/i18n/navigation';
import { CallToActionProps, Item } from '~/shared/types';

function isAppHref(href?: string) {
  return Boolean(href && href.startsWith('/') && !href.startsWith('//'));
}

const ActionRow = ({ title, description, href, index }: Item & { index: number }) => {
  const inner = (
    <div className="group flex items-start justify-between gap-6 border-t border-cream/20 py-6 transition-colors">
      <div className="flex gap-4">
        <span className="font-heading mt-1 text-sm text-highlight-300" aria-hidden>
          {String(index + 1).padStart(2, '0')}
        </span>
        <div>
          <h3 className="font-heading text-2xl font-normal tracking-tight text-cream transition-colors group-hover:text-highlight-300">
            {title}
          </h3>
          {description && <p className="mt-1.5 max-w-md text-sm leading-relaxed text-cream/65">{description}</p>}
        </div>
      </div>
      {href && (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors group-hover:border-highlight-400 group-hover:bg-highlight-500 group-hover:text-ink">
          <IconArrowUpRight className="h-5 w-5" />
        </span>
      )}
    </div>
  );

  if (!href) return inner;

  return isAppHref(href) ? (
    <Link href={href as string} className="block">
      {inner}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block">
      {inner}
    </a>
  );
};

const CallToAction2 = ({ title, subtitle, items, id }: CallToActionProps) => (
  <section
    id={id || 'callToActionTwo'}
    className="relative overflow-hidden bg-primary-900 text-cream dark:bg-slate-950"
  >
    <div
      aria-hidden
      className="pointer-events-none absolute -right-24 top-0 h-[30rem] w-[30rem] rounded-full bg-highlight-500/10 blur-3xl"
    />
    <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-28">
      <div className="lg:self-center">
        {title && (
          <h2 className="font-heading text-balance text-4xl font-normal leading-[1.02] tracking-[-0.035em] text-cream sm:text-5xl lg:text-6xl">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/70">{subtitle}</p>
        )}
      </div>
      <div className="lg:self-center">
        {items && items.map((item, index) => <ActionRow key={`call-to-action-item-${index}`} {...item} index={index} />)}
        <div className="border-t border-cream/20" />
      </div>
    </div>
  </section>
);

export default CallToAction2;
