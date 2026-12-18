import Headline from '../common/Headline';
import Collapse from '../common/Collapse';
import { IconMinus, IconPlus } from '@tabler/icons-react';
import { CallToActionType, FAQsProps, Item } from '~/shared/types';
import CTA from '../common/CTA';
import WidgetWrapper from '../common/WidgetWrapper';

const FAQs3 = ({ header, items, callToAction, id, hasBackground = false }: FAQsProps) => (
  <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="max-w-7xl">
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          {header && (
            <Headline
              header={{ ...header, position: 'left' }}
              containerClass="mb-6"
              titleClass="text-3xl sm:text-4xl lg:text-5xl"
              subtitleClass="text-left"
            />
          )}
          {callToAction && (
            <CTA
              callToAction={callToAction as CallToActionType}
              linkClass="btn btn-primary"
              containerClass="w-fit"
            />
          )}
        </div>
      </div>
      <div className="lg:col-span-8">
        <div className="border-t border-ink/15 dark:border-cream/15">
          <Collapse
            items={items as Item[]}
            classCollapseItem="border-b border-ink/15 py-6 dark:border-cream/15"
            iconUp={<IconMinus className="mt-1 h-5 w-5 shrink-0 text-highlight-600 dark:text-highlight-300" />}
            iconDown={<IconPlus className="mt-1 h-5 w-5 shrink-0 text-highlight-600 dark:text-highlight-300" />}
          />
        </div>
      </div>
    </div>
  </WidgetWrapper>
);

export default FAQs3;
