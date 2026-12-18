import Image from 'next/image';
import { SocialProofProps } from '~/shared/types';
import WidgetWrapper from '../common/WidgetWrapper';

const SocialProof = ({ images, id, hasBackground = false }: SocialProofProps) => (
  <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="py-10 md:py-14 lg:py-16">
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 md:gap-x-16">
      {images &&
        images.map(({ src, alt, link }, index) => (
          <a
            key={`item-social-proof-${index}`}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center opacity-70 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0 md:h-16"
          >
            <Image
              src={src}
              alt={alt}
              className="max-h-full max-w-[9.5rem] object-contain md:max-w-[11rem]"
              width={176}
              height={64}
              sizes="(max-width: 768px) 152px, 176px"
              style={{ width: 'auto', height: 'auto' }}
              loading="lazy"
              decoding="async"
            />
          </a>
        ))}
    </div>
  </WidgetWrapper>
);

export default SocialProof;
