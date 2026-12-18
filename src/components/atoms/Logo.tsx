import Image from 'next/image';

const Logo = () => (
  <span className="ml-1 flex items-center gap-2.5">
    <Image
      src="/logo-simple.svg"
      alt=""
      width={44}
      height={49}
      className="h-10 w-auto dark:h-9 dark:rounded-full dark:bg-cream dark:p-1 md:h-11 dark:md:h-10"
      priority
    />
    <span className="flex flex-col leading-none">
      <span className="font-heading text-xl font-medium tracking-tight text-ink md:text-[1.45rem] dark:text-cream">
        Daniel Assefa
      </span>
      <span className="mt-1 text-[0.72rem] font-medium tracking-wide text-stone-600 dark:text-stone-400">
        Building Consultant
      </span>
    </span>
  </span>
);

export default Logo;
