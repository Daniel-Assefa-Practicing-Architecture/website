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
    'inline-flex items-center justify-center rounded-full p-2.5 text-ink/60 transition-colors hover:bg-cream/70 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-terracotta dark:text-stone-400 dark:hover:bg-white/5 dark:hover:text-highlight-300 disabled:opacity-40';

  if (!mounted) {
    return (
      <button type="button" className={buttonCls} aria-label={t('toggleDark')} disabled>
        <IconMoon className="h-5 w-5" />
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
    </button>
  );
};

export default ToggleDarkMode;
