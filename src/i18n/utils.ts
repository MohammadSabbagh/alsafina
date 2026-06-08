import { defaultLang, type Lang } from './ui';

// Build a path for a given language + slug.
// Arabic (default) → /slug ; others → /fr/slug or /en/slug
export function localizedPath(lang: Lang, slug = ''): string {
  const clean = slug.replace(/^\/+|\/+$/g, '');
  const base = lang === defaultLang ? '' : `/${lang}`;
  return clean ? `${base}/${clean}/` : `${base}/`;
}

// Given the current path, strip the locale prefix to get the bare slug,
// so the language switcher can link to the same page in another language.
export function pathToSlug(pathname: string): string {
  let p = pathname.replace(/^\/+|\/+$/g, '');
  const parts = p.split('/');
  if (parts[0] === 'fr' || parts[0] === 'en') {
    parts.shift();
  }
  return parts.join('/');
}
