import Image from 'next/image';

import { ContentProps } from '~/shared/types';
import Headline from '../common/Headline';
import WidgetWrapper from '../common/WidgetWrapper';
import ConstructionSwing from './ConstructionSwing';

const Content = ({
  header,
  content,
  items,
  image,
  gallery,
  isReversed,
  isAfterContent,
  showConstruction = false,
  id,
  hasBackground = false,
}: ContentProps) => {
  const hasGallery = Boolean(gallery && gallery.length > 0);
  const hasMedia = Boolean(image) || showConstruction || hasGallery;

  return (
    <WidgetWrapper
      id={id ? id : ''}
      hasBackground={hasBackground}
      containerClass={`${isAfterContent ? 'pt-0 md:pt-0 lg:pt-0 pb-16 md:pb-24 lg:pb-28' : ''}`}
    >
      {header && (
        <div className={`${hasMedia ? 'max-w-3xl' : 'max-w-4xl'}`}>
          <Headline
            header={{ ...header, position: 'left' }}
            containerClass="mb-0"
            titleClass="text-3xl sm:text-4xl lg:text-5xl"
          />
        </div>
      )}
      <div className="mx-auto mt-10 max-w-7xl md:mt-14">
        <div
          className={`${
            hasMedia
              ? `md:flex ${isReversed ? 'md:flex-row-reverse' : ''} md:items-center md:gap-12 lg:gap-20`
              : ''
          }`}
        >
          <div className={`self-center ${hasMedia ? 'md:basis-1/2' : 'max-w-4xl'}`}>
            {content && (
              <div className="mb-9 text-lg leading-relaxed text-stone-600 dark:text-stone-400 md:text-xl">
                {content}
              </div>
            )}

            {items && items.length > 0 && (
              <div
                className={`grid gap-x-8 gap-y-6 ${
                  showConstruction ? 'sm:grid-cols-2' : items.length > 1 ? 'sm:grid-cols-3' : 'grid-cols-1'
                }`}
              >
                {items.map(({ title, description }, index) => (
                  <div
                    key={`content-item-${index}`}
                    className="border-t border-ink/15 pt-4 dark:border-cream/15"
                  >
                    {title && (
                      <h3
                        className={`font-heading font-normal tracking-[-0.02em] text-ink dark:text-cream ${
                          showConstruction ? 'text-lg' : 'text-2xl leading-tight'
                        }`}
                      >
                        {title}
                      </h3>
                    )}
                    {description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                        {description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {hasMedia && (
            <div
              className="mt-10 md:mt-0 md:basis-1/2"
              aria-hidden={!hasGallery && !showConstruction ? true : undefined}
            >
              {hasGallery ? (
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {gallery!.map((item, index) => (
                    <div
                      key={`content-gallery-${index}`}
                      className={`relative overflow-hidden rounded-[1.5rem] bg-cream dark:bg-slate-800 sm:rounded-[2rem] ${
                        index === 0 ? 'col-span-2' : ''
                      }`}
                    >
                      <Image
                        className={`w-full object-cover ${
                          index === 0
                            ? 'aspect-[16/9]'
                            : 'aspect-[4/5]'
                        }`}
                        src={item.src}
                        width={index === 0 ? 960 : 480}
                        height={index === 0 ? 540 : 600}
                        alt={item.alt}
                        sizes={
                          index === 0
                            ? '(max-width: 768px) 100vw, 36rem'
                            : '(max-width: 768px) 50vw, 18rem'
                        }
                        loading="lazy"
                        decoding="async"
                        {...(typeof item.src === 'object' ? { placeholder: 'blur' as const } : {})}
                        quality={70}
                      />
                    </div>
                  ))}
                </div>
              ) : showConstruction ? (
                <div className="construction-swing--inline mx-auto flex max-w-xl items-center justify-center rounded-[2rem] bg-cream/60 p-6 dark:bg-slate-900 md:p-8">
                  <ConstructionSwing />
                </div>
              ) : (
                image && (
                  <div className="relative mx-auto max-w-2xl overflow-hidden rounded-[2rem] bg-cream dark:bg-slate-800">
                    <Image
                      className="h-[20rem] w-full object-cover sm:h-[24rem] md:h-[28rem]"
                      src={image.src}
                      width={828}
                      height={828}
                      alt={image.alt}
                      sizes="(max-width: 768px) 100vw, 36rem"
                      loading="lazy"
                      decoding="async"
                      {...(typeof image.src === 'object' ? { placeholder: 'blur' as const } : {})}
                      quality={70}
                    />
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </WidgetWrapper>
  );
};

export default Content;
