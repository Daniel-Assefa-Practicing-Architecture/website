import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { join } from 'node:path';

import { resolveBlogSlugPath } from '../src/utils/blogSlug.js';

const BLOG_DIR = join(process.cwd(), 'src/content/blog');

describe('blog slug security (path traversal)', () => {
  it('resolves legitimate slugs to files inside the blog dir', () => {
    const filepath = resolveBlogSlugPath(BLOG_DIR, 'place-and-memory', '.en.md');
    assert.ok(filepath, 'expected a real slug to resolve');
    assert.ok(filepath.startsWith(BLOG_DIR));
  });

  it('rejects path traversal and malformed slugs', () => {
    const attacks = [
      '../package',
      '../../package',
      '../../../etc/passwd',
      '..%2f..%2fpackage',
      '%2e%2e%2fpackage',
      '....//....//package',
      '..\\..\\package',
      '/etc/passwd',
      'a/../b',
      '.hidden',
      '..',
      '.',
      'x..y',
      'a/b',
      'a\\b',
      'sl\u0000ug',
      '',
      '   ',
    ];
    for (const slug of attacks) {
      assert.equal(
        resolveBlogSlugPath(BLOG_DIR, slug, '.en.md'),
        null,
        `must reject slug: ${JSON.stringify(slug)}`,
      );
    }
  });

  it('rejects non-string slugs', () => {
    assert.equal(resolveBlogSlugPath(BLOG_DIR, undefined, '.en.md'), null);
    assert.equal(resolveBlogSlugPath(BLOG_DIR, null, '.en.md'), null);
    assert.equal(resolveBlogSlugPath(BLOG_DIR, {}, '.en.md'), null);
    assert.equal(resolveBlogSlugPath(BLOG_DIR, ['place-and-memory'], '.en.md'), null);
  });
});
