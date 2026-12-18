import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import md from 'markdown-it';
import LocalePage from '~/components/common/LocalePage';

export const metadata: Metadata = {
  title: 'Terms and conditions',
};

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <LocalePage params={params}>
      {(locale) => {
        const fileName = locale === 'am' ? 'terms.am.md' : 'terms.md';
        const filePath = path.join(process.cwd(), 'src/content/terms', fileName);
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
