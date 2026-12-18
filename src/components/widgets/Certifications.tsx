import { IconCompass, IconRuler2 } from '@tabler/icons-react';
import CTA from '~/components/common/CTA';
import { CallToActionType, FeaturesProps } from '~/shared/types';

type CertificationsProps = FeaturesProps & {
  callToAction?: CallToActionType;
};

const icons = [IconCompass, IconCompass, IconRuler2, IconRuler2];
const iconColors = ['text-highlight-300', 'text-issue-blue', 'text-issue-orange', 'text-issue-red'];

const Certifications = ({ header, items, id, callToAction }: CertificationsProps) => {
  if (!items?.length) return null;

  return (
    <section
      id={id || undefined}
      className="not-prose relative scroll-mt-24 overflow-hidden bg-primary-900 text-cream dark:bg-slate-950"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full bg-highlight-500/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8 lg:py-28">
        {header && (
          <div className="max-w-3xl">
            {header.title && (
              <h2 className="font-heading text-balance text-3xl font-normal leading-[1.05] tracking-[-0.03em] text-cream sm:text-4xl lg:text-5xl">
                {header.title}
              </h2>
            )}
            {header.subtitle && (
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/70">{header.subtitle}</p>
            )}
          </div>
        )}

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ title, description }, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div
                key={`cert-${index}`}
                className="border-t border-cream/20 pt-6"
              >
                <div className="flex items-center justify-between">
                  <span className={iconColors[index % iconColors.length]}>
                    <Icon className="h-8 w-8" stroke={1.3} aria-hidden />
                  </span>
                  <span className="font-heading text-sm text-cream/40">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-heading mt-6 text-xl font-normal leading-snug text-cream">{title}</h3>
                {description && (
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">{description}</p>
                )}
              </div>
            );
          })}
        </div>

        {callToAction && (
          <div className="mt-12">
            <CTA callToAction={callToAction} linkClass="btn btn-light" containerClass="w-fit" />
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;
