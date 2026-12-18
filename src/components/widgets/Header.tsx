'use client';

import { useRef, useState } from 'react';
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
  'flex items-center rounded-full px-3.5 py-2 text-sm font-medium tracking-wide text-ink/80 transition-colors duration-150 hover:bg-cream/60 hover:text-primary-700 dark:text-stone-300 dark:hover:bg-white/5 dark:hover:text-highlight-300';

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

  return (
    <header
      className={`top-0 z-40 mx-auto w-full flex-none border-b border-ink/10 bg-paper/90 backdrop-blur-md transition-all duration-100 ease-in dark:border-white/10 dark:bg-slate-950/90 ${
        isSticky ? 'sticky' : 'relative'
      } ${isToggleMenuOpen ? 'h-screen md:h-auto' : 'h-auto'}`}
      id="header"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between py-4 md:py-0 ${
            isToggleMenuOpen
              ? 'border-b border-ink/10 bg-paper dark:border-white/10 dark:bg-slate-950 md:border-none md:bg-transparent'
              : ''
          }`}
        >
          <Link
            className="flex items-center"
            href="/"
            onClick={() =>
              isToggleMenuOpen ? handleToggleMenuOnClick() : setIsDropdownOpen(updatedIsDropdownOpen as boolean[])
            }
          >
            <Logo />
          </Link>
          <div className="flex items-center gap-1 md:hidden">
            {showLanguageSelector && <LanguageSelector />}
            <ToggleMenu handleToggleMenuOnClick={handleToggleMenuOnClick} isToggleMenuOpen={isToggleMenuOpen} />
          </div>
        </div>
        <nav
          className={`${isToggleMenuOpen ? 'block' : 'hidden'} h-screen md:flex md:h-auto md:items-center md:overflow-visible ${
            position === 'right' ? 'justify-end' : position === 'left' ? 'justify-start' : 'justify-center'
          } w-auto overflow-y-auto text-ink dark:text-stone-200`}
          aria-label="Main navigation"
        >
          <ul
            ref={ref}
            className="mt-4 mb-36 flex w-full flex-col gap-1 text-lg md:m-0 md:flex-row md:items-center md:gap-0.5 md:self-center md:text-base"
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
                        {t(label || '')}{' '}
                        {Icon && (
                          <Icon
                            className={`${
                              isDropdownOpen[index] ? 'rotate-180' : ''
                            } ml-1 hidden h-3.5 w-3.5 transition-transform md:inline`}
                          />
                        )}
                      </button>
                      <ul
                        className={`${
                          isDropdownOpen[index] ? 'mt-1 block' : 'md:hidden'
                        } z-[60] rounded-2xl border border-ink/10 bg-paper p-2 pl-4 font-medium shadow-xl dark:border-white/10 dark:bg-slate-900 md:absolute md:min-w-[220px] md:pl-2`}
                      >
                        {links.map(({ label: label2, href: href2 }, index2) => (
                          <li key={`item-link-${index2}`}>
                            <Link
                              className="block whitespace-nowrap rounded-xl px-4 py-2.5 text-sm text-ink/80 transition-colors hover:bg-cream/70 hover:text-primary-700 dark:text-stone-300 dark:hover:bg-white/5 dark:hover:text-highlight-300"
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
                      onClick={() => (isToggleMenuOpen ? handleToggleMenuOnClick() : handleDropdownOnClick(index))}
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
            isToggleMenuOpen ? 'block' : 'hidden'
          } fixed bottom-0 left-0 w-full justify-end border-t border-ink/10 bg-paper p-4 dark:border-white/10 dark:bg-slate-950 md:static md:mb-0 md:flex md:w-auto md:items-center md:self-center md:border-none md:bg-transparent md:p-0`}
        >
          <div className="flex w-full items-center justify-between md:w-auto md:gap-2">
            {showToggleTheme && <ToggleDarkMode />}
            {showLanguageSelector && (
              <span className="hidden md:inline">
                <LanguageSelector />
              </span>
            )}
            {showRssFeed && (
              <Link
                className="inline-flex items-center rounded-full p-2.5 text-sm text-ink/60 hover:bg-cream/70 hover:text-primary-700 focus:outline-none dark:text-stone-400 dark:hover:bg-white/5"
                aria-label="RSS Feed"
                href=""
              >
                <IconRss className="h-5 w-5" />
              </Link>
            )}
            {actions && actions.length > 0 && (
              <div className="ml-4 flex w-max flex-wrap justify-end rtl:ml-0 rtl:mr-4">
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
