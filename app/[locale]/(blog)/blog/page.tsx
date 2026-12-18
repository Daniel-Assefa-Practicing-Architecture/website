import type { Metadata } from 'next';
import { Suspense } from 'react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '~/i18n/navigation';
import { findLatestPosts } from '~/utils/posts';

const issueTones = [
  { card: 'bg-issue-red text-cream', frame: 'bg-paper/90' },
  { card: 'bg-issue-blue text-ink', frame: 'bg-paper/90' },
  { card: 'bg-issue-orange text-ink', frame: 'bg-paper/90' },
  { card: 'bg-issue-black text-cream', frame: 'bg-cream/15' },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Blog' });
  return { title: t('title') };
}

async function BlogBody({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Blog' });
  const posts = (await findLatestPosts({ locale, count: 48 })).reverse();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <header className="mb-12 max-w-3xl md:mb-16">
        <h1 className="font-heading text-balance text-5xl font-normal leading-[1.0] tracking-[-0.035em] text-ink dark:text-cream md:text-6xl lg:text-7xl">
          {t('title')}
        </h1>
      </header>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map(({ slug, title, image }: { slug: string; title: string; image: string }, index: number) => {
          const tone = issueTones[index % issueTones.length];
          const isGraphic = image?.endsWith('.svg') || image?.endsWith('.png');
          return (
            <Link
              key={slug}
              href={`/${slug}`}
              className={`group relative flex min-h-[28rem] flex-col overflow-hidden rounded-[1.75rem] p-6 md:min-h-[32rem] md:p-8 ${tone.card}`}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-current opacity-15"
              />
              <h2 className="font-heading relative max-w-[16ch] text-3xl font-normal leading-[1.05] tracking-[-0.025em] md:text-4xl">
                {title}
              </h2>
              <div className="relative mt-8 flex flex-1 items-end justify-end">
                <div
                  className={`aspect-[4/3] w-[92%] overflow-hidden rounded-tl-[7rem] rounded-br-[1.25rem] ${tone.frame}`}
                >
                  <Image
                    width={650}
                    height={488}
                    alt={title}
                    src={`${image}`}
                    className={`h-full w-full transition duration-500 group-hover:scale-[1.04] ${
                      isGraphic ? 'object-contain p-4' : 'object-cover'
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-[40vh]" aria-hidden />}>
      <BlogBody params={params} />
    </Suspense>
  );
}
