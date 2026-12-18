import Form from '../common/Form';
import Headline from '../common/Headline';
import { ContactProps } from '~/shared/types';
import WidgetWrapper from '../common/WidgetWrapper';

const Contact = ({ header, content, items, form, mapEmbedUrl, mapTitle, id, hasBackground = false }: ContactProps) => (
  <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="max-w-7xl">
    {header && (
      <Headline
        header={header}
        containerClass="max-w-3xl"
        titleClass="text-3xl sm:text-4xl lg:text-5xl"
      />
    )}
    <div className="flex items-stretch justify-center">
      <div className={`grid w-full gap-10 lg:gap-14 ${form || mapEmbedUrl ? 'lg:grid-cols-2' : 'md:grid-cols-1'}`}>
        <div className="h-full">
          {content && (
            <p className="mb-10 max-w-md text-lg leading-relaxed text-stone-600 dark:text-stone-400">{content}</p>
          )}
          <ul className="space-y-7">
            {items &&
              items.map(({ title, description, icon: Icon }, index) => (
                <li key={`item-contact-${index}`} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-700 text-cream dark:bg-primary-500">
                    {Icon && <Icon className="h-5 w-5" />}
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-medium leading-snug text-ink dark:text-cream">
                      {title}
                    </h3>
                    {typeof description === 'string' ? (
                      <p className="mt-1 leading-relaxed text-stone-600 dark:text-stone-400">{description}</p>
                    ) : (
                      description &&
                      description.map((desc, indexDesc) => (
                        <p key={`text-description-${indexDesc}`} className="mt-1 leading-relaxed text-stone-600 dark:text-stone-400">
                          {desc}
                        </p>
                      ))
                    )}
                  </div>
                </li>
              ))}
          </ul>
        </div>
        {mapEmbedUrl && (
          <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-cream dark:border-white/10 dark:bg-slate-800">
            <iframe
              title={mapTitle || 'Studio location map'}
              src={mapEmbedUrl}
              className="h-[min(30rem,70vh)] w-full border-0 lg:h-full lg:min-h-[30rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
        {form && !mapEmbedUrl && (
          <Form {...form} containerClass="card h-fit max-w-2xl mx-auto p-6 md:p-10" btnPosition="center" />
        )}
      </div>
    </div>
  </WidgetWrapper>
);

export default Contact;
