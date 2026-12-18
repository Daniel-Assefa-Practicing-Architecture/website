import { footerData } from '~/shared/data/global.data';

const Footer = () => {
  const { title, links, columns, socials, footNote } = footerData;

  return (
    <footer className="relative border-t border-ink/10 bg-primary-900 text-cream dark:border-white/10 dark:bg-slate-950">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-4 gap-y-8 py-14 sm:gap-8 md:py-16">
          <div className="col-span-12 lg:col-span-4">
            <div className="mb-3">
              <a className="font-heading inline-block text-2xl font-medium tracking-tight text-cream" href="/">
                {title}
              </a>
            </div>
            <div className="text-sm text-cream/65">
              <ul className="mb-4 flex pr-2 md:mb-0 rtl:pr-0 rtl:pl-2">
                {links &&
                  links.map(({ label, href }, index) => (
                    <li key={`item-link-${index}`}>
                      <a
                        className="duration-150 ease-in-out hover:text-highlight-300 hover:underline underline-offset-4"
                        aria-label={label}
                        href={href}
                      >
                        {label}
                      </a>
                      {links.length - 1 !== index && <span className="mx-1">·</span>}
                    </li>
                  ))}
              </ul>
            </div>
          </div>
          {columns.map(({ title, links }, index) => (
            <div key={`item-column-${index}`} className="col-span-6 md:col-span-3 lg:col-span-2">
              <div className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-highlight-300">
                {title}
              </div>
              <ul className="text-sm">
                {links &&
                  links.map(({ label, href }, index2) => (
                    <li key={`item-column-link-${index2}`} className="mb-2">
                      <a
                        className="text-cream/80 transition duration-150 ease-in-out hover:text-highlight-300 hover:underline underline-offset-4"
                        aria-label={label}
                        href={href}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4 border-t border-cream/15 py-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex md:ml-4 md:order-1 rtl:md:ml-0 rtl:md:mr-4">
            {socials.map(({ label, icon: Icon, href }, index) => (
              <li key={`item-social-${index}`}>
                <a
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream/80 transition-colors hover:border-highlight-400 hover:bg-highlight-500 hover:text-ink"
                  aria-label={label}
                  href={href}
                >
                  {Icon && <Icon className="h-5 w-5" />}
                </a>
              </li>
            ))}
          </ul>
          <div className="text-sm text-cream/65">{footNote}</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
