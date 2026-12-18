import Image from 'next/image';
import { HeroProps } from '~/shared/types';
import CTA from '../common/CTA';

const Hero = ({ title, subtitle, callToAction, callToAction2, image }: HeroProps) => {
  return (
    <section id="heroOne" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-32 h-[26rem] w-[26rem] rounded-full bg-highlight-500/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 md:pb-20 md:pt-24 lg:px-8">
        <div className="max-w-4xl">
          {title && (
            <h1 className="font-heading max-w-4xl text-balance text-5xl font-normal leading-[1.0] tracking-[-0.035em] text-ink dark:text-cream sm:text-6xl lg:text-7xl">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600 dark:text-stone-400 md:text-xl">
              {subtitle}
            </p>
          )}
          {(callToAction || callToAction2) && (
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {callToAction && <CTA callToAction={callToAction} linkClass="btn btn-primary" />}
              {callToAction2 && <CTA callToAction={callToAction2} linkClass="btn" />}
            </div>
          )}
        </div>

        {image && (
          <div className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-[2rem] bg-cream dark:bg-slate-800">
            <Image
              className="h-auto max-h-[30rem] w-full object-cover"
              src={image.src}
              alt={image.alt}
              width={1280}
              height={720}
              sizes="(max-width: 768px) 100vw, 64rem"
              style={{ width: '100%', height: 'auto' }}
              loading="eager"
              {...(typeof image.src === 'object' ? { placeholder: 'blur' as const } : {})}
              priority
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
