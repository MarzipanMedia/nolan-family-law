/**
 * Reads the articles and profiles imported from WordPress (D-35) and resolves their
 * "route:<key>" link tokens through the routes file, so imported content never links
 * through a redirect under either URL mode (D-25).
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { routes, url, type RouteKey } from '@/config/routes';

export interface Imported {
  slug: string; path: string; title: string; seoTitle: string; description: string;
  image: string; date: string; modified: string; jobTitle?: string; h1?: string; key?: string; html: string;
  /** Notes on corrections and added sentences made in the import (staging only). */
  reviewNotes?: string[];
}

const dir = join(process.cwd(), 'src/content/imported');
/**
 * Copy rewritten by the client after the import (Tash, Dec 2026). A file here, named like the
 * imported one, replaces only the fields it holds (usually title, html, modified, reviewNotes).
 * It lives outside src/content/imported so `npm run import`, which empties that folder, cannot
 * undo it. Never put slug, path or seoTitle here: the URL and title tag stay the imported ones.
 */
const rewrites = join(process.cwd(), 'src/content/rewrites');

function read(kind: 'articles' | 'profiles' | 'pages', slug: string): Imported | null {
  const file = join(dir, kind, `${slug}.json`);
  if (!/^[a-zA-Z0-9-]+$/.test(slug) || !existsSync(file)) return null;
  const rec = JSON.parse(readFileSync(file, 'utf8')) as Imported;
  const over = join(rewrites, kind, `${slug}.json`);
  if (existsSync(over)) {
    const { slug: _s, path: _p, seoTitle: _t, ...fields } = JSON.parse(readFileSync(over, 'utf8')) as Partial<Imported>;
    Object.assign(rec, fields);
  }
  rec.html = rec.html.replace(/href="route:([^"#]+)(#[^"]*)?"/g, (_, key: string, hash = '') => {
    // A link to a page that is not built yet stays as text-only rather than a 404.
    if (!routes[key]) return 'data-missing-route=""';
    return `href="${url(key as RouteKey)}${hash}"`;
  });
  return rec;
}

export const getArticle = (slug: string) => read('articles', slug);
export const getProfile = (slug: string) => read('profiles', slug);
/** A page carried over from WordPress, by route key (D-22). */
export const getCarryOver = (key: string) => read('pages', key);

import index from '@/content/imported/index.json';
export interface ArticleSummary { slug: string; title: string; date?: string; description?: string }
export interface ProfileSummary { slug: string; title: string; jobTitle?: string; image?: string }
/** The article list, with any rewritten title or description from src/content/rewrites. */
export const articleList = (): ArticleSummary[] =>
  (index.articles as ArticleSummary[])
    .map((a) => {
      const over = join(rewrites, 'articles', `${a.slug}.json`);
      if (!existsSync(over)) return a;
      const r = JSON.parse(readFileSync(over, 'utf8')) as Partial<Imported>;
      return { ...a, ...(r.title ? { title: r.title } : {}), ...(r.description ? { description: r.description } : {}) };
    })
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
/** Profiles in the order the live team page shows them; anyone not on it follows alphabetically. */
export function profileList(): ProfileSummary[] {
  const order = ((index as { teamOrder?: string[] }).teamOrder ?? []);
  const rank = (slug: string) => { const i = order.indexOf(slug); return i === -1 ? 999 : i; };
  return [...(index.profiles as ProfileSummary[])].sort((a, b) => rank(a.slug) - rank(b.slug) || a.title.localeCompare(b.title));
}
