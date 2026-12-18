import { FAQsProps } from '~/shared/types';
import Headline from '../common/Headline';
import WidgetWrapper from '../common/WidgetWrapper';
import { IconArrowDownRight } from '@tabler/icons-react';

const FAQs = ({ header, items, id, hasBackground = false }: FAQsProps) => (
  <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="max-w-6xl">
    {header && (
      <Headline
        header={header}
        containerClass="max-w-3xl"
        titleClass="text-3xl sm:text-4xl lg:text-5xl"
      />
    )}
    <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
      {items &&
        items.map(({ title, description }, index) => (
          <div key={`faq-${index}`} className="flex gap-4 border-t border-ink/15 pt-5 dark:border-cream/15">
            <IconArrowDownRight
              className="mt-1 h-6 w-6 shrink-0 text-highlight-600 dark:text-highlight-300"
              aria-hidden
            />
            <div>
              {title && (
                <h3 className="font-heading text-xl font-medium leading-snug tracking-tight text-ink dark:text-cream">
                  {title}
                </h3>
              )}
              {description && (
                <p className="mt-2 leading-relaxed text-stone-600 dark:text-stone-400">{description}</p>
              )}
            </div>
          </div>
        ))}
    </div>
  </WidgetWrapper>
);

export default FAQs;
