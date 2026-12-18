'use client';

import { IconChevronDown, IconChevronUp } from '@tabler/icons-react';
import useCollapse from '~/hooks/useCollapse';
import { CollapseProps } from '~/shared/types';

const Collapse = ({ items, classCollapseItem, iconUp, iconDown }: CollapseProps) => {
  const { activeIndex, handleSetIndex } = useCollapse();

  return (
    <>
      {items.map(({ title, description }, index) => {
        const isOpen = activeIndex === index;
        return (
          <div
            key={`accordion-${index}`}
            onClick={() => handleSetIndex(index)}
            className="mx-auto max-w-4xl cursor-pointer select-none bg-transparent text-base text-ink dark:text-cream"
          >
            <div className={classCollapseItem}>
              <div
                className="flex w-full items-start justify-between gap-6"
                id={`accordion__heading-${index}`}
                aria-disabled="false"
                aria-expanded={isOpen}
                aria-controls={`accordion__panel-${index}`}
                role="button"
              >
                <h2 className="font-heading w-full text-xl font-normal leading-snug tracking-[-0.01em] text-ink sm:text-2xl dark:text-cream">
                  {title}
                </h2>
                {iconDown && iconUp ? (
                  isOpen ? (
                    iconUp
                  ) : (
                    iconDown
                  )
                ) : isOpen ? (
                  <IconChevronUp className="mt-1 h-5 w-5 shrink-0 text-highlight-600 dark:text-highlight-300" />
                ) : (
                  <IconChevronDown className="mt-1 h-5 w-5 shrink-0 text-highlight-600 dark:text-highlight-300" />
                )}
              </div>
              {isOpen && (
                <div
                  className="mt-3 select-none"
                  aria-labelledby={`accordion__heading-${index}`}
                  id={`accordion__panel-${index}`}
                >
                  <p className="max-w-3xl text-base leading-relaxed text-stone-600 dark:text-stone-400">
                    {description}
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
};

export default Collapse;
