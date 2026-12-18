'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { HeroProps } from '~/shared/types';
import CTA from '../common/CTA';

const HERO_VIDEO =
  'https://s3.ca-central-1.amazonaws.com/danielgebre.net/images/15575346-hd_1920_1080_30fps.mp4';

type ArchitecturalHeroProps = HeroProps & {
  videoSrc?: string;
};

const ArchitecturalHero = ({
  title,
  subtitle,
  callToAction,
  callToAction2,
  videoSrc = HERO_VIDEO,
}: ArchitecturalHeroProps) => {
  const t = useTranslations('Home');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let sourceAttached = false;

    const attachAndPlay = () => {
      if (!sourceAttached) {
        video.src = videoSrc;
        sourceAttached = true;
        video.load();
      }
      if (media.matches) {
        video.pause();
      } else {
        void video.play().catch(() => {
          /* Autoplay can be blocked; muted + playsInline usually works. */
        });
      }
    };

    const syncMotion = () => {
      if (!sourceAttached) return;
      if (media.matches) {
        video.pause();
      } else {
        void video.play().catch(() => undefined);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          attachAndPlay();
        } else {
          video.pause();
        }
      },
      { rootMargin: '120px' },
    );

    observer.observe(video);
    media.addEventListener('change', syncMotion);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', syncMotion);
    };
  }, [videoSrc]);

  return (
    <section id="heroOne" className="relative flex min-h-[92svh] items-end overflow-hidden bg-primary-950">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-950/15 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary-950/75 via-primary-950/25 to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-28 sm:px-6 md:pb-14 lg:px-8">
        <div className="max-w-5xl">
          {title && (
            <h1 className="font-heading text-balance text-5xl font-normal leading-[0.98] tracking-[-0.035em] text-cream sm:text-6xl md:text-7xl lg:text-[5.4rem]">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80 md:text-xl">{subtitle}</p>
          )}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {callToAction && <CTA callToAction={callToAction} linkClass="btn btn-light" />}
            {callToAction2 && <CTA callToAction={callToAction2} linkClass="btn btn-outline-light" />}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-cream/20 pt-5 text-[0.68rem] font-medium tracking-[0.14em] text-cream/65 sm:flex-row sm:items-center sm:justify-between">
          <span>{t('location')}</span>
          <span>{t('disciplines')}</span>
        </div>
      </div>
    </section>
  );
};

export default ArchitecturalHero;
