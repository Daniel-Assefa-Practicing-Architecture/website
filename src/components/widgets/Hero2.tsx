import Image from 'next/image';
import { HeroProps } from '~/shared/types';
import CTA from '../common/CTA';

const Hero2 = ({ title, subtitle, callToAction, callToAction2, image }: HeroProps) => {
  return (
    <section className="relative overflow-hidden bg-paper dark:bg-slate-950" id="heroTwo">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-[24rem] w-[24rem] rounded-full bg-cream/80 blur-3xl dark:bg-slate-900/60"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-center gap-12 md:grid-cols-12 lg:gap-16">
          <div className="md:col-span-7">
            {title && (
              <h1 className="font-heading text-balance text-4xl font-normal leading-[1.02] tracking-[-0.035em] text-ink dark:text-cream sm:text-5xl lg:text-6xl">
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
            <div className="md:col-span-5">
              <div className="relative mx-auto overflow-hidden rounded-[2rem] bg-cream shadow-[0_30px_60px_-40px_rgba(1,51,40,0.65)] dark:bg-slate-800">
                <Image
                  className="h-[22rem] w-full object-cover sm:h-[26rem] md:h-[30rem]"
                  src={image.src}
                  alt={image.alt}
                  width={720}
                  height={900}
                  sizes="(max-width: 768px) 100vw, 36rem"
                  loading="eager"
                  {...(typeof image.src === 'object' ? { placeholder: 'blur' as const } : {})}
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero2;
