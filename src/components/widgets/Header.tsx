'use client';

import { useEffect, useRef, useState } from 'react';
import { IconRss } from '@tabler/icons-react';
import { useOnClickOutside } from '~/hooks/useOnClickOutside';
import ToggleDarkMode from '~/components/atoms/ToggleDarkMode';
import LanguageSelector from '~/components/atoms/LanguageSelector';
import { Link } from '~/i18n/navigation';
import Logo from '~/components/atoms/Logo';
import ToggleMenu from '../atoms/ToggleMenu';
import { headerData } from '~/shared/data/global.data';
import CTA from '../common/CTA';
import { CallToActionType } from '~/shared/types';
import { useTranslations } from 'next-intl';

const navLinkClass =
  'flex w-full items-center justify-between rounded-full px-3.5 py-3 text-lg font-medium tracking-wide text-ink/85 transition-colors duration-150 hover:bg-stone-100 hover:text-primary-700 dark:text-stone-200 dark:hover:bg-white/5 dark:hover:text-highlight-300 xl:w-auto xl:justify-start xl:px-3 xl:py-2 xl:text-[1.05rem]';

const Header = () => {
  const t = useTranslations();
  const { links, actions, isSticky, showToggleTheme, showRssFeed, showLanguageSelector, position } = headerData;

  const ref = useRef(null);

  const updatedIsDropdownOpen =
    links &&
    links.map(() => {
      return false;
    });

  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean[]>(updatedIsDropdownOpen as boolean[]);
  const [isToggleMenuOpen, setIsToggleMenuOpen] = useState<boolean>(false);

  const handleDropdownOnClick = (index: number) => {
    setIsDropdownOpen((prevValues) => {
      const newValues = [...(prevValues as boolean[])];
      newValues.forEach((value, i) => {
        if (value === true) {
          newValues[i] = false;
        } else {
          newValues[i] = i === index;
        }
      });
      return newValues;
    });
  };

  const handleCloseDropdownOnClick = (index: number) => {
    setIsDropdownOpen((prevValues) => {
      const newValues = [...(prevValues as boolean[])];
      newValues[index] = false;
      return newValues;
    });
  };

  const handleToggleMenuOnClick = () => {
    setIsToggleMenuOpen(!isToggleMenuOpen);
  };

  useOnClickOutside(ref, () => {
    setIsDropdownOpen(updatedIsDropdownOpen as boolean[]);
  });

  useEffect(() => {
    if (!isToggleMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    if (window.matchMedia('(max-width: 1279px)').matches) {
      document.body.style.overflow = 'hidden';
    }

    const closeOnDesktop = () => {
      if (window.innerWidth >= 1280) {
        setIsToggleMenuOpen(false);
        setIsDropdownOpen(updatedIsDropdownOpen as boolean[]);
      }
    };

    window.addEventListener('resize', closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('resize', closeOnDesktop);
    };
  }, [isToggleMenuOpen]);

  return (
    <header
      className={`top-0 z-40 w-full flex-none border-b border-ink/10 bg-paper/95 backdrop-blur-md transition-all duration-100 ease-in dark:border-white/10 dark:bg-slate-950/95 ${
        isSticky ? 'sticky' : 'relative'
      } ${isToggleMenuOpen ? 'max-xl:fixed max-xl:inset-0 max-xl:z-50 max-xl:h-svh xl:h-auto' : 'h-auto'}`}
      id="header"
    >
      <div className="mx-auto flex h-full w-full max-w-7xl flex-col px-4 sm:px-6 xl:h-auto xl:flex-row xl:items-center xl:justify-between xl:px-8 xl:py-3">
        <div className="flex w-full items-center justify-between py-5 xl:w-auto xl:py-0">
          <Link
            className="flex items-center"
            href="/"
            onClick={() => {
              if (isToggleMenuOpen) handleToggleMenuOnClick();
              setIsDropdownOpen(updatedIsDropdownOpen as boolean[]);
            }}
          >
            <Logo />
          </Link>
          <div className="flex items-center gap-0.5 xl:hidden">
            {showLanguageSelector && <LanguageSelector />}
            {showToggleTheme && <ToggleDarkMode />}
            <ToggleMenu handleToggleMenuOnClick={handleToggleMenuOnClick} isToggleMenuOpen={isToggleMenuOpen} />
          </div>
        </div>

        <nav
          className={`${isToggleMenuOpen ? 'flex' : 'hidden'} min-h-0 w-full flex-1 flex-col overflow-y-auto pb-28 xl:flex xl:w-auto xl:flex-none xl:flex-row xl:items-center xl:overflow-visible xl:pb-0 ${
            position === 'right' ? 'xl:justify-end' : position === 'left' ? 'xl:justify-start' : 'xl:justify-center'
          } text-ink dark:text-stone-200`}
          aria-label={t('Header.mainNavigation')}
        >
          <ul
            ref={ref}
            className="flex w-full flex-col gap-1 pt-2 text-lg xl:m-0 xl:flex-row xl:items-center xl:gap-0.5 xl:pt-0 xl:text-base"
          >
            {links &&
              links.map(({ label, href, icon: Icon, links }, index) => (
                <li key={`item-link-${index}`} className={links?.length ? 'relative' : ''}>
                  {links && links.length ? (
                    <>
                      <button
                        type="button"
                        className={navLinkClass}
                        onClick={() => handleDropdownOnClick(index)}
                        aria-expanded={!!isDropdownOpen[index]}
                      >
                        <span>{t(label || '')}</span>
                        {Icon && (
                          <Icon
                            className={`${
                              isDropdownOpen[index] ? 'rotate-180' : ''
                            } ml-1 h-3.5 w-3.5 transition-transform`}
                          />
                        )}
                      </button>
                      <ul
                        className={`${
                          isDropdownOpen[index] ? 'mt-1 flex' : 'hidden'
                        } flex-col gap-0.5 pl-3 xl:absolute xl:left-0 xl:top-full xl:z-[60] xl:mt-2 xl:min-w-[220px] xl:rounded-2xl xl:border xl:border-ink/10 xl:bg-paper xl:p-2 xl:pl-2 xl:shadow-xl xl:dark:border-white/10 xl:dark:bg-slate-900`}
                      >
                        {links.map(({ label: label2, href: href2 }, index2) => (
                          <li key={`item-link-${index2}`}>
                            <Link
                              className="block whitespace-nowrap rounded-xl px-4 py-2.5 text-sm text-ink/80 transition-colors hover:bg-stone-100 hover:text-primary-700 dark:text-stone-300 dark:hover:bg-white/5 dark:hover:text-highlight-300"
                              href={href2 as string}
                              onClick={() =>
                                isToggleMenuOpen ? handleToggleMenuOnClick() : handleCloseDropdownOnClick(index)
                              }
                            >
                              {t(label2 || '')}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link
                      className={navLinkClass}
                      href={href as string}
                      onClick={() => {
                        if (isToggleMenuOpen) handleToggleMenuOnClick();
                        handleCloseDropdownOnClick(index);
                      }}
                    >
                      {t(label || '')}
                    </Link>
                  )}
                </li>
              ))}
          </ul>
        </nav>

        <div
          className={`${
            isToggleMenuOpen ? 'flex' : 'hidden'
          } fixed inset-x-0 bottom-0 z-50 w-full items-center justify-between border-t border-ink/10 bg-paper p-4 dark:border-white/10 dark:bg-slate-950 xl:static xl:z-auto xl:flex xl:w-auto xl:justify-end xl:border-none xl:bg-transparent xl:p-0`}
        >
          <div className="flex w-full items-center justify-between xl:w-auto xl:gap-2">
            <div className="hidden items-center gap-1 xl:flex">
              {showToggleTheme && <ToggleDarkMode />}
              {showLanguageSelector && <LanguageSelector />}
              {showRssFeed && (
                <Link
                  className="inline-flex items-center rounded-full p-2.5 text-sm text-ink/60 hover:bg-stone-100 hover:text-primary-700 focus:outline-none dark:text-stone-400 dark:hover:bg-white/5"
                  aria-label={t('Header.rssFeed')}
                  href=""
                >
                  <IconRss className="h-5 w-5" />
                </Link>
              )}
            </div>
            {actions && actions.length > 0 && (
              <div className="ml-auto flex w-max flex-wrap justify-end xl:ml-1 rtl:ml-0 rtl:mr-1">
                {actions.map((callToAction, index) => {
                  const action = callToAction as CallToActionType;
                  return (
                    <CTA
                      key={`item-action-${index}`}
                      callToAction={{
                        ...action,
                        text: action.text ? t(action.text) : action.text,
                      }}
                      linkClass="btn btn-primary m-1 py-2.5 px-6 text-sm font-semibold"
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
