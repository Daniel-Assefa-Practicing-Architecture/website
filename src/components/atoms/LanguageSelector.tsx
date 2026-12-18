'use client';

import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { IconWorld, IconChevronDown } from '@tabler/icons-react';

import { useOnClickOutside } from '~/hooks/useOnClickOutside';
import { usePathname, useRouter } from '~/i18n/navigation';

export const LOCALE_STORAGE_KEY = 'preferred-locale';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'am', name: 'አማርኛ' },
];

function setNextLocaleCookie(locale: string) {
  document.cookie = `NEXT_LOCALE=${encodeURIComponent(locale)}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

const LanguageSelector = () => {
  const t = useTranslations('Header');
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useOnClickOutside(ref, () => setIsOpen(false));

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale]);

  const handleSelect = (code: string) => {
    setIsOpen(false);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
    setNextLocaleCookie(code);

    const query = searchParams.toString();
    const href = query ? `${pathname}?${query}` : pathname;

    router.replace(href, { locale: code });
    router.refresh();
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center rounded-full px-2.5 py-2 text-sm text-ink/70 transition-colors hover:bg-stone-100 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-terracotta dark:text-stone-300 dark:hover:bg-white/5 dark:hover:text-highlight-300"
        aria-label={t('selectLanguage')}
        aria-expanded={isOpen}
      >
        <IconWorld className="h-5 w-5" />
        <span className="ml-1 text-xs font-semibold uppercase tracking-wide">
          {locale === 'am' ? 'አማ' : 'EN'}
        </span>
        <IconChevronDown className={`ml-1 h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-36 overflow-hidden rounded-2xl border border-ink/10 bg-paper p-1.5 shadow-xl dark:border-white/10 dark:bg-slate-900">
          {languages.map((lang) => (
            <button
              type="button"
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className={`block w-full rounded-xl px-3.5 py-2 text-left text-sm transition-colors hover:bg-stone-100 dark:hover:bg-white/5 ${
                locale === lang.code ? 'bg-stone-100 font-semibold dark:bg-white/10' : ''
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
