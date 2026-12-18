import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import md from 'markdown-it';
import { getTranslations } from 'next-intl/server';
import LocalePage from '~/components/common/LocalePage';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Header' });
  return { title: t('privacy') };
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <LocalePage params={params}>
      {(locale) => {
        const fileName = locale === 'am' ? 'privacy.am.md' : 'privacy.md';
        const filePath = path.join(process.cwd(), 'src/content/privacy', fileName);
        const fileContent = fs.readFileSync(filePath, 'utf8');

        return (
          <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
            <div
              className="prose prose-primary-theme prose-headings:font-heading prose-headings:font-normal prose-headings:tracking-[-0.02em] prose-img:rounded-2xl prose-a:underline-offset-4 prose-lg dark:prose-invert lg:prose-xl max-w-none"
              dangerouslySetInnerHTML={{
                __html: md({
                  html: true,
                }).render(fileContent),
              }}
            />
          </div>
        );
      }}
    </LocalePage>
  );
}
