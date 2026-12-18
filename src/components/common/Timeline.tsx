import { twMerge } from 'tailwind-merge';
import { Timeline as TimelineType } from '~/shared/types';

const Timeline = ({
  id,
  items,
  defaultIcon: DefaultIcon,
  containerClass,
  panelClass,
  iconClass,
  titleClass,
  descriptionClass,
}: TimelineType) => {
  return (
    <>
      {items && items.length && (
        <div className={twMerge('', containerClass)}>
          {items.map(({ title, description, icon: Icon }, index = 0) => (
            <div key={id ? `item-${id}-${index}` : `item-grid-${index}`} className={twMerge('flex', panelClass)}>
              <div className="mr-5 flex flex-col items-center rtl:mr-0 rtl:ml-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary-700/25 bg-white text-primary-700 dark:border-cream/20 dark:bg-slate-900 dark:text-cream">
                  {Icon ? (
                    <Icon className={twMerge('h-5 w-5', iconClass)} />
                  ) : DefaultIcon ? (
                    <DefaultIcon className={twMerge('h-5 w-5', iconClass)} />
                  ) : null}
                </div>

                {index !== items.length - 1 && (
                  <div className="my-1 w-px flex-1 bg-primary-700/20 dark:bg-cream/15" />
                )}
              </div>
              <div className={`pt-1.5 ${index !== items.length - 1 ? 'pb-9' : ''}`}>
                {title && (
                  <h3
                    className={twMerge(
                      'font-heading mb-1.5 text-xl font-medium tracking-tight text-ink dark:text-cream',
                      titleClass,
                    )}
                  >
                    {title}
                  </h3>
                )}
                {description && (
                  <p className={twMerge('leading-relaxed text-stone-600 dark:text-stone-400', descriptionClass)}>
                    {description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default Timeline;
