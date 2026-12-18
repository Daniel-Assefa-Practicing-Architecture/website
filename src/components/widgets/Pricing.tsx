import { useTranslations } from 'next-intl';
import { CallToActionType, PricingProps } from '~/shared/types';
import CTA from '../common/CTA';
import Headline from '../common/Headline';
import WidgetWrapper from '../common/WidgetWrapper';
import { IconCheck } from '@tabler/icons-react';

const Pricing = ({ header, prices, id, hasBackground = false }: PricingProps) => {
  const t = useTranslations('Pricing');

  return (
  <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="max-w-7xl">
    {header && (
      <Headline
        header={header}
        containerClass="max-w-3xl"
        titleClass="text-3xl sm:text-4xl lg:text-5xl"
      />
    )}
    <div className="grid gap-6 md:grid-cols-3">
      {prices &&
        prices.map(
          ({ title, subtitle, price, period, items, callToAction, hasRibbon = false, ribbonTitle }, index) => (
            <div
              key={`pricing-${index}`}
              className={`relative flex flex-col rounded-[2rem] border p-7 md:p-8 ${
                hasRibbon
                  ? 'border-primary-700 bg-primary-900 text-cream shadow-[0_30px_60px_-40px_rgba(1,51,40,0.8)] dark:border-primary-500 dark:bg-slate-900'
                  : 'border-ink/10 bg-white text-ink dark:border-white/10 dark:bg-slate-900'
              }`}
            >
              {hasRibbon && ribbonTitle && (
                <span className="ribbon absolute right-6 top-6">{ribbonTitle}</span>
              )}

              <div className={hasRibbon ? 'pr-28' : ''}>
                {title && (
                  <h3
                    className={`font-heading text-2xl font-normal leading-tight tracking-tight ${
                      hasRibbon ? 'text-cream' : 'text-ink dark:text-cream'
                    }`}
                  >
                    {title}
                  </h3>
                )}
                {subtitle && (
                  <p className={`mt-2 text-sm leading-relaxed ${hasRibbon ? 'text-cream/70' : 'text-stone-600 dark:text-stone-400'}`}>
                    {subtitle}
                  </p>
                )}
              </div>

              <div
                className={`my-8 border-y py-6 ${
                  hasRibbon ? 'border-cream/20' : 'border-ink/10 dark:border-white/10'
                }`}
              >
                <div className="flex items-baseline gap-2">
                  <span
                    className={`font-heading text-4xl font-normal tracking-tight ${
                      hasRibbon ? 'text-cream' : 'text-ink dark:text-cream'
                    }`}
                  >
                    {price === 0 ? t('free') : `$${price}`}
                  </span>
                  {period && (
                    <span className={`text-sm ${hasRibbon ? 'text-cream/65' : 'text-stone-500'}`}>{period}</span>
                  )}
                </div>
              </div>

              {items && (
                <ul className="mb-8 flex-1 space-y-3.5">
                  {items.map(({ description }, itemIndex) => (
                    <li key={`pricing-item-${itemIndex}`} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          hasRibbon ? 'bg-highlight-500 text-ink' : 'bg-primary-700 text-cream'
                        }`}
                      >
                        <IconCheck className="h-3.5 w-3.5" stroke={2.5} />
                      </span>
                      <span
                        className={`text-sm leading-relaxed ${
                          hasRibbon ? 'text-cream/85' : 'text-stone-700 dark:text-stone-300'
                        }`}
                      >
                        {description}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {callToAction && (
                <CTA
                  callToAction={callToAction as CallToActionType}
                  linkClass={`btn w-full ${hasRibbon ? 'btn-light' : ''}`}
                />
              )}
            </div>
          ),
        )}
    </div>
  </WidgetWrapper>
  );
};

export default Pricing;
