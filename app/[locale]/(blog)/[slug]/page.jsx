import { Suspense } from 'react';
import md from 'markdown-it';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import { findPostBySlug, findLatestPosts } from '~/utils/posts';

/** `html: false` — raw HTML in markdown is escaped, never injected (XSS-safe). */
const markdown = md({ html: false });

const getFormattedDate = (date) => date;

export async function generateMetadata({ params }) {
  const { slug, locale } = await params;
  const post = await findPostBySlug(slug, locale);
  if (!post) {
    return notFound();
  }
  return { title: post.title, description: post.description };
}

export async function generateStaticParams() {
  return (await findLatestPosts()).map(({ slug }) => ({ slug }));
}

async function PostBody({ params }) {
  const { slug, locale } = await params;
  const post = await findPostBySlug(slug, locale);

  if (!post) {
    return notFound();
  }

  return (
    <section className="mx-auto py-14 text-ink dark:text-stone-200 sm:py-20 lg:py-24">
      <article>
        <header>
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="text-sm font-medium text-stone-500 dark:text-stone-400">
              <time dateTime={post.publishDate}>{getFormattedDate(post.publishDate)}</time>
            </p>
            <h1 className="font-heading mt-4 text-balance text-4xl font-normal leading-[1.05] tracking-[-0.035em] text-ink dark:text-cream md:text-5xl lg:text-6xl">
              {post.title}
            </h1>
          </div>
          {post.image ? (
            <div className="mx-auto mt-10 max-w-5xl px-4 sm:px-6">
              <Image
                src={post.image}
                className={`mx-auto max-h-[32rem] w-full rounded-[2rem] bg-cream dark:bg-slate-800 ${
                  String(post.image).endsWith('.svg') || String(post.image).endsWith('.png')
                    ? 'object-contain'
                    : 'object-cover'
                }`}
                sizes="(max-width: 900px) 100vw, 1024px"
                alt={post.description}
                loading="eager"
                priority
                width={1024}
                height={576}
              />
            </div>
          ) : (
            <div className="mx-auto mt-8 max-w-3xl px-4 sm:px-6">
              <div className="border-t border-ink/10 dark:border-cream/10" />
            </div>
          )}
        </header>
        <div
          className="prose prose-primary-theme prose-headings:font-heading prose-headings:font-normal prose-headings:tracking-[-0.02em] prose-img:rounded-2xl prose-a:underline-offset-4 container prose-lg mx-auto mt-10 max-w-3xl px-6 dark:prose-invert lg:prose-xl"
          dangerouslySetInnerHTML={{ __html: markdown.render(post.content) }}
        />
      </article>
    </section>
  );
}

export default function Page({ params }) {
  return (
    <Suspense fallback={<div className="min-h-[40vh]" aria-hidden />}>
      <PostBody params={params} />
    </Suspense>
  );
}
