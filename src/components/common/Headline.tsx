import { HeadlineProps } from '~/shared/types';
import { twMerge } from 'tailwind-merge';

const Headline = ({ header, containerClass, titleClass, subtitleClass }: HeadlineProps) => {
  const { title, subtitle, position } = header;

  const alignClass =
    position === 'left' ? 'text-left ml-0' : position === 'right' ? 'text-right mr-0' : 'text-center';

  return (
    <div className="mb-4">
      {(title || subtitle) && (
        <div className={twMerge('mx-auto mb-10 md:mb-14', alignClass, containerClass)}>
          {title && (
            <h2
              className={twMerge(
                'font-heading text-balance font-normal leading-[1.05] tracking-[-0.03em] text-ink dark:text-cream',
                titleClass,
              )}
            >
              {title}
            </h2>
          )}
          {subtitle && (
            <p
              className={twMerge(
                `mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-stone-600 md:text-xl dark:text-stone-400 ${alignClass}`,
                subtitleClass,
              )}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Headline;
