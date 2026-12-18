import Image from 'next/image';
import { FeaturesProps } from '~/shared/types';
import WidgetWrapper from '../common/WidgetWrapper';
import Headline from '../common/Headline';
import ItemGrid from '../common/ItemGrid';

const Features4 = ({
  header,
  items,
  columns = 2,
  image,
  isBeforeContent,
  isAfterContent,
  id,
  hasBackground = false,
  isImageDisplayed = true,
}: FeaturesProps) => (
  <WidgetWrapper
    id={id}
    hasBackground={hasBackground}
    containerClass={`${isBeforeContent ? 'md:pb-8 lg:pb-12' : ''} ${isAfterContent ? 'pt-0 md:pt-0 lg:pt-0' : ''}`}
  >
    {header && (
      <Headline
        header={header}
        containerClass="max-w-3xl"
        titleClass="text-3xl sm:text-4xl lg:text-5xl"
      />
    )}
    {isImageDisplayed && image && (
      <div aria-hidden="true" className="mx-auto mb-12 max-w-6xl overflow-hidden rounded-[2rem] bg-cream dark:bg-slate-800">
        <Image
          className="h-[16rem] w-full object-cover sm:h-[22rem] md:h-[26rem]"
          src={image.src}
          alt={image.alt}
          width={1200}
          height={520}
          sizes="(max-width: 64rem) 100vw, 72rem"
          loading="lazy"
          decoding="async"
        />
      </div>
    )}
    <ItemGrid
      items={items}
      columns={columns}
      defaultColumns={4}
      containerClass={`mx-auto max-w-5xl gap-x-10 gap-y-10 ${columns === 2 ? '' : 'sm:grid-cols-2 lg:grid-cols-4'}`}
      panelClass="flex max-w-full"
      titleClass="text-xl"
      descriptionClass="text-sm md:text-base"
      iconClass="h-11 w-11 shrink-0 rounded-full bg-cream p-2.5 text-primary-700 dark:bg-slate-800 dark:text-highlight-300"
    />
  </WidgetWrapper>
);

export default Features4;
