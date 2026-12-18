import { CallToActionProps, CallToActionType } from '~/shared/types';
import CTA from '../common/CTA';
import WidgetWrapper from '../common/WidgetWrapper';

const CallToAction = ({ title, subtitle, callToAction, id, hasBackground = false }: CallToActionProps) => {
  const { text, href } = callToAction as CallToActionType;

  return (
    <WidgetWrapper id={id ? id : ''} hasBackground={hasBackground} containerClass="max-w-5xl">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-primary-900 px-6 py-14 text-center text-cream dark:bg-slate-900 md:px-14 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-highlight-500/15 blur-3xl"
        />
        {title && (
          <h2 className="font-heading relative text-balance text-3xl font-normal leading-[1.05] tracking-[-0.03em] text-cream sm:text-4xl md:text-5xl">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="relative mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-cream/70">{subtitle}</p>
        )}
        {text && href && (
          <CTA
            callToAction={callToAction as CallToActionType}
            containerClass="relative mt-9 sm:mx-auto sm:w-fit"
            linkClass="btn btn-light"
          />
        )}
      </div>
    </WidgetWrapper>
  );
};

export default CallToAction;
