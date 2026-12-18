import { StatsProps } from '~/shared/types';
import { getSuffixNumber } from '~/utils/utils';
import WidgetWrapper from '../common/WidgetWrapper';

const statColors = [
  'text-primary-700 dark:text-cream',
  'text-issue-red',
  'text-issue-blue',
  'text-issue-orange',
  'text-primary-700 dark:text-cream',
];

const Stats = ({ items, id, hasBackground = false }: StatsProps) => (
  <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="max-w-7xl">
    <div className="grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
      {items.map(({ title, description }, index) => (
        <div
          key={`item-stat-${index}`}
          className="border-l border-ink/15 pl-5 dark:border-cream/15 md:pl-7"
        >
          <div
            className={`font-heading text-4xl font-normal leading-none tracking-[-0.035em] sm:text-5xl lg:text-[3.25rem] ${
              statColors[index % statColors.length]
            }`}
          >
            {typeof title === 'number' ? getSuffixNumber(title) : title}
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
