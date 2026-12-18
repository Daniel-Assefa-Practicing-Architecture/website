import { twMerge } from 'tailwind-merge';
import type { ItemGrid as ItemGridType } from '~/shared/types';
import CTA from './CTA';

const ItemGrid = ({
  id,
  items,
  columns,
  defaultColumns,
  defaultIcon: DefaultIcon,
  containerClass,
  panelClass,
  iconClass,
  titleClass,
  descriptionClass,
  actionClass,
}: ItemGridType) => {
  return (
    <>
      {items && (
        <div
          className={twMerge(
            `mx-auto grid gap-8 md:gap-y-12 ${
              (columns || defaultColumns) === 4
                ? 'sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                : (columns || defaultColumns) === 3
                ? 'sm:grid-cols-2 lg:grid-cols-3'
                : (columns || defaultColumns) === 2
                ? 'sm:grid-cols-2'
                : 'max-w-4xl'
            }`,
            containerClass,
          )}
        >
          {items.map(({ title, description, icon: Icon, callToAction }, index) => (
            <div key={id ? `item-${id}-${index}` : `item-grid-${index}`}>
              <div className={twMerge('flex max-w-md flex-row', panelClass)}>
                <div className="flex justify-center">
                  {Icon ? (
                    <Icon className={twMerge('mr-3 mt-0.5 h-6 w-6 rtl:mr-0 rtl:ml-3', iconClass)} />
                  ) : DefaultIcon ? (
                    <DefaultIcon className={twMerge('mr-3 mt-0.5 h-6 w-6 rtl:mr-0 rtl:ml-3', iconClass)} />
                  ) : null}
                </div>
                <div>
                  {title && (
                    <h3
                      className={twMerge(
                        'font-heading text-xl font-medium tracking-tight text-ink dark:text-cream',
                        titleClass,
                      )}
                    >
                      {title}
                    </h3>
                  )}
                  {description && (
                    <p
                      className={twMerge(
                        `leading-relaxed text-stone-600 dark:text-stone-400 ${title ? 'mt-2' : ''}`,
                        descriptionClass,
                      )}
                    >
                      {description}
                    </p>
                  )}
                  {callToAction && (
                    <CTA
                      callToAction={callToAction}
                      linkClass={twMerge(
                        `${
                          title || description ? 'mt-3' : ''
                        } text-sm font-semibold text-primary-700 hover:underline dark:text-highlight-300 cursor-pointer`,
                        actionClass,
                      )}
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default ItemGrid;
