import Image from 'next/image';
import { IconCheck } from '@tabler/icons-react';
import { StepsProps } from '~/shared/types';
import WidgetWrapper from '../common/WidgetWrapper';
import Timeline from '../common/Timeline';
import Headline from '../common/Headline';

const Steps = ({
  id,
  header,
  items,
  isImageDisplayed = true,
  image,
  isReversed = false,
  hasBackground = false,
}: StepsProps) => (
  <WidgetWrapper
    id={id ? id : ''}
    hasBackground={hasBackground}
    containerClass={isImageDisplayed ? 'max-w-7xl' : 'max-w-4xl'}
  >
    <div
      className={`flex flex-col gap-12 lg:gap-16 ${
        isReversed ? 'md:flex-row-reverse' : ''
      } ${isImageDisplayed ? 'md:flex-row md:items-start' : ''}`}
    >
      <div className={`${isImageDisplayed ? 'md:basis-[54%]' : 'w-full'}`}>
        {header && (
          <Headline
            header={{ ...header, position: 'left' }}
            containerClass="mb-8 md:mb-10"
            titleClass="text-3xl sm:text-4xl lg:text-5xl"
            subtitleClass="text-left"
          />
        )}
        <Timeline items={items} defaultIcon={IconCheck} iconClass="text-primary-700 dark:text-cream" />
      </div>
      {isImageDisplayed && image && (
        <div className="relative md:basis-[46%]">
          <div className="sticky top-28 overflow-hidden rounded-[2rem] bg-cream dark:bg-slate-800">
            <Image
              src={image.src}
              width={640}
              height={900}
              alt={image.alt}
              {...(typeof image.src === 'object' ? { placeholder: 'blur' as const } : {})}
              className="h-[22rem] w-full object-cover object-top md:h-[34rem]"
              quality={70}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      )}
    </div>
  </WidgetWrapper>
);

export default Steps;
