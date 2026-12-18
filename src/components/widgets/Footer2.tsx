'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '~/i18n/navigation';
import { footerData2 } from '~/shared/data/global.data';
import { STUDIO_PHONES } from '~/shared/data/studio';

const Footer2 = () => {
  const t = useTranslations('Footer');
  const { socials } = footerData2;

  const columns = [
    {
      title: t('studio'),
      texts: [t('addis'), t('practice')],
    },
    {
      title: t('phone'),
      texts: [...STUDIO_PHONES],
    },
    {
      title: t('email'),
      texts: ['danassgebbal12@gmail.com'],
    },
  ];

  const links = [
    { label: t('terms'), href: '/terms' as const },
    { label: t('privacy'), href: '/privacy' as const },
  ];

  return (
    <footer className="relative overflow-hidden bg-primary-900 text-cream dark:bg-slate-950">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-highlight-500/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 border-b border-cream/15 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/Logo.svg"
                alt="Daniel Assefa Building Consultant"
                width={104}
                height={104}
                className="h-24 w-24 rounded-full bg-cream object-contain p-2"
              />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/70">
              {t('addis')}
            </p>
          </div>

          {columns.map(({ title, texts }, index) => (
            <div key={`item-column-${index}`} className="lg:col-span-2">
              <h3 className="mb-4 text-sm font-medium tracking-wide text-highlight-300">{title}</h3>
              {texts.map((text, index2) => (
                <p key={`item-text-${index2}`} className="mb-1.5 text-sm leading-relaxed text-cream/80">
                  {text}
                </p>
              ))}
            </div>
          ))}

          <div className="lg:col-span-1">
            <h3 className="mb-4 text-sm font-medium tracking-wide text-highlight-300">{t('social')}</h3>
            <ul className="flex gap-2">
              {socials.map(({ label, icon: Icon, href }, index) => (
                <li key={`item-social-${index}`}>
                  <a
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream/80 transition-colors hover:border-highlight-400 hover:bg-highlight-500 hover:text-ink focus:outline-none focus:ring-2 focus:ring-highlight-300"
                    aria-label={label}
                    href={href}
                  >
                    {Icon && <Icon className="h-5 w-5" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-7 text-sm text-cream/65 md:flex-row md:items-center md:justify-between">
          <div>
            © {new Date().getFullYear()} {t('practice')}
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {links.map(({ label, href }, index) => (
              <li key={`item-link-${index}`}>
                <Link
                  className="transition-colors hover:text-highlight-300 hover:underline underline-offset-4"
                  aria-label={label}
                  href={href}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer2;
