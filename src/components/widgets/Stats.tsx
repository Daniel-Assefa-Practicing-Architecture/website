import { StatsProps } from '~/shared/types';
import { getSuffixNumber } from '~/utils/utils';
import WidgetWrapper from '../common/WidgetWrapper';

const Stats = ({ items, id, hasBackground = false }: StatsProps) => (
  <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="max-w-7xl">
    <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
      {items.map(({ title, description }, index) => (
        <div
          key={`item-stat-${index}`}
          className="border-l border-ink/15 pl-5 dark:border-cream/15 md:pl-7"
        >
          <div className="font-heading text-5xl font-normal leading-none tracking-[-0.035em] text-primary-700 dark:text-cream md:text-6xl">
            {getSuffixNumber(title as number)}
          </div>
          <p className="mt-3 text-sm font-medium text-stone-600 dark:text-stone-400">
            {description}
          </p>
        </div>
      ))}
    </div>
  </WidgetWrapper>
);

export default Stats;
