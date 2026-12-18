'use client';

import { useTranslations } from 'next-intl';

const SkipToContent = () => {
  const t = useTranslations('A11y');

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-primary-900 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream"
    >
      {t('skipToContent')}
    </a>
  );
};

export default SkipToContent;
