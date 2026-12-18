import type { Metadata } from 'next';
import { Suspense } from 'react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '~/i18n/navigation';
import { findLatestPosts } from '~/utils/posts';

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
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map(({ slug, title, image }: { slug: string; title: string; image: string }) => (
          <Link key={slug} href={`/${slug}`} className="group block">
            <div className="overflow-hidden rounded-[1.5rem] bg-cream dark:bg-slate-800">
              <Image
                width={650}
                height={408}
                alt={title}
                src={`${image}`}
                className={`aspect-[16/10] w-full transition duration-500 group-hover:scale-[1.04] ${
                  image?.endsWith('.svg') || image?.endsWith('.png')
                    ? 'bg-primary-900 object-contain'
                    : 'object-cover'
                }`}
                loading="lazy"
                decoding="async"
              />
            </div>
            <h2 className="font-heading mt-5 text-2xl font-normal leading-snug tracking-tight text-ink transition-colors group-hover:text-primary-700 dark:text-cream dark:group-hover:text-highlight-300">
              {title}
            </h2>
          </Link>
        ))}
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
