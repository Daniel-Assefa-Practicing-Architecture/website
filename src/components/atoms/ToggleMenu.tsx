'use client';

import { useTranslations } from 'next-intl';
import { IconMenu, IconX } from '@tabler/icons-react';
import { ToggleMenuProps } from '~/shared/types';

const ToggleMenu = ({ handleToggleMenuOnClick, isToggleMenuOpen }: ToggleMenuProps) => {
  const t = useTranslations('Header');

  return (
    <button
      type="button"
      className="inline-flex items-center rounded-full p-2.5 text-sm text-ink/70 transition hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-terracotta dark:text-stone-300 dark:hover:bg-white/5"
      aria-label={t('toggleMenu')}
      onClick={handleToggleMenuOnClick}
    >
      {isToggleMenuOpen ? <IconX className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
    </button>
  );
};

export default ToggleMenu;
