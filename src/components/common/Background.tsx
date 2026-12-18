import { BackgroundProps } from '~/shared/types';

const Background = ({ children, hasBackground }: BackgroundProps) => {
  return (
    <div
      className={`absolute inset-0 ${
        hasBackground
          ? 'bg-stone-100 dark:bg-slate-900/70'
          : 'bg-transparent'
      }`}
    >
      {children}
    </div>
  );
};

export default Background;
