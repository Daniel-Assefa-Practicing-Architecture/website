'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

const Logo = () => {
  const t = useTranslations('Header');

  return (
    <span className="ml-1 flex items-center gap-2.5">
      <Image
        src="/logo-simple.svg"
        alt=""
        width={44}
        height={49}
        className="h-10 w-auto dark:h-9 dark:rounded-full dark:bg-cream dark:p-1 md:h-11 dark:md:h-10"
        priority
      />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-xl font-semibold tracking-tight text-ink md:text-[1.55rem] dark:text-cream">
          Daniel Assefa
        </span>
        <span className="font-heading mt-1 text-[0.82rem] font-bold uppercase leading-none tracking-[0.04em] text-issue-red sm:text-[0.95rem] md:text-[1.02rem] dark:text-[#ff7a6d]">
          {t('years')}
        </span>
      </span>
    </span>
  );
};

export default Logo;
