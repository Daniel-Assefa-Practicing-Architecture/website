import { join, resolve, sep } from 'path';

/**
 * Slug allow-listing and path containment for blog markdown files.
 *
 * Slugs come from request URLs (e.g. `/blog/[slug]`) and must never be able to
 * escape the blog content directory. This module is deliberately dependency-free
 * (no `~/` aliases) so it can be unit-tested with plain Node.
 */

/** Only plain identifiers: letters, digits, dots, underscores, hyphens. No separators, no `..`, no null bytes. */
const SAFE_SLUG = /^[a-z0-9][a-z0-9._-]*$/i;

/**
 * Resolve `slug` + `suffix` (e.g. `.en.md`) inside `blogDir`.
 * Returns the absolute file path, or `null` if the slug is unsafe.
 * @param {string} blogDir absolute, normalized directory the slug must stay within
 * @param {string} slug candidate slug from user input
 * @param {string} suffix required file suffix (e.g. `.${locale}.md`)
 * @returns {string | null}
 */
export function resolveBlogSlugPath(blogDir, slug, suffix) {
  if (typeof slug !== 'string' || !SAFE_SLUG.test(slug) || slug.includes('..')) return null;

  const dirPrefix = blogDir.endsWith(sep) ? blogDir : `${blogDir}${sep}`;
  const filepath = resolve(join(blogDir, `${slug}${suffix}`));

  // Defense in depth: even a validated slug must resolve inside `blogDir`.
  return filepath.startsWith(dirPrefix) ? filepath : null;
}
