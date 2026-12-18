'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { IconMoon, IconSun } from '@tabler/icons-react';

import { useTheme } from '~/components/atoms/Providers';

const ToggleDarkMode = () => {
  const t = useTranslations('Header');
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const buttonCls =
    'inline-flex items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-ink/70 transition-colors hover:bg-stone-100 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-terracotta dark:text-stone-300 dark:hover:bg-white/5 dark:hover:text-highlight-300 disabled:opacity-40';

  if (!mounted) {
    return (
      <button type="button" className={buttonCls} aria-label={t('toggleDark')} disabled>
        <IconMoon className="h-5 w-5" />
        <span className="hidden text-xs font-semibold xl:inline">{t('dark')}</span>
      </button>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={() => toggleTheme()}
      className={buttonCls}
      aria-label={isDark ? t('switchToLight') : t('switchToDark')}
    >
      {isDark ? <IconSun className="h-5 w-5" /> : <IconMoon className="h-5 w-5" />}
      <span className="hidden text-xs font-semibold xl:inline">{isDark ? t('light') : t('dark')}</span>
    </button>
  );
};

export default ToggleDarkMode;
