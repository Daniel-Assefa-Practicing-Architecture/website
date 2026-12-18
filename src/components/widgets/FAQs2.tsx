import Headline from '../common/Headline';
import Collapse from '../common/Collapse';
import { IconMinus, IconPlus } from '@tabler/icons-react';
import { FAQsProps, Item } from '~/shared/types';
import WidgetWrapper from '../common/WidgetWrapper';

const FAQs2 = ({ header, items, id, hasBackground = false }: FAQsProps) => (
  <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="max-w-5xl">
    {header && (
      <Headline
        header={header}
        containerClass="max-w-3xl"
        titleClass="text-3xl sm:text-4xl lg:text-5xl"
      />
    )}
    <Collapse
      items={items as Item[]}
      classCollapseItem="border-b border-ink/15 py-6 dark:border-cream/15"
      iconUp={<IconMinus className="mt-1 h-5 w-5 shrink-0 text-highlight-600 dark:text-highlight-300" />}
      iconDown={<IconPlus className="mt-1 h-5 w-5 shrink-0 text-highlight-600 dark:text-highlight-300" />}
    />
  </WidgetWrapper>
);

export default FAQs2;
