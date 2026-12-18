/** Content-only placeholder — do not blank the whole viewport over the header. */
export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-busy="true" aria-live="polite">
      <div className="h-4 w-32 animate-pulse rounded-full bg-highlight-500/20" />
      <div className="mt-4 h-12 w-80 max-w-full animate-pulse rounded-lg bg-cream dark:bg-slate-800" />
      <div className="mt-6 h-4 max-w-xl animate-pulse rounded bg-cream/70 dark:bg-slate-800" />
      <div className="mt-3 h-4 max-w-lg animate-pulse rounded bg-cream/70 dark:bg-slate-800" />
    </div>
  );
}
