import fa from './fa.json';
import en from './en.json';

export const languages = {
  fa: 'فارسی',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'fa';
export const ui = { fa, en } as const;
export type UI = typeof fa;

export function isLang(value: string | undefined): value is Lang {
  return value === 'fa' || value === 'en';
}

/**
 * Deployment sub-path, e.g. `/Site-Dozabane-keshavarzi` on GitHub Pages.
 * Empty string when the site is served from the domain root.
 */
export const basePath = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');

/** Prefix an absolute site path with the deployment sub-path. */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  return `${basePath}${path}`;
}

/** Remove the deployment sub-path from a pathname. */
export function stripBase(pathname: string): string {
  if (basePath && pathname.startsWith(basePath)) {
    const rest = pathname.slice(basePath.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname;
}

export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = stripBase(url.pathname).split('/');
  if (isLang(maybeLang)) return maybeLang;
  return defaultLang;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'fa' ? 'en' : 'fa';
}

/** `${lang}/path/` including the deployment sub-path, trailing slash enforced. */
export function route(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return withBase(clean ? `/${lang}/${clean}/` : `/${lang}/`);
}

export function absoluteUrl(path: string, site: string): string {
  return new URL(path, site).toString();
}

/** Swap the language segment of a pathname while keeping the same page. */
export function switchLangPath(pathname: string, target: Lang): string {
  const parts = stripBase(pathname)
    .split('/')
    .filter(Boolean);
  if (isLang(parts[0])) {
    parts[0] = target;
  } else {
    parts.unshift(target);
  }
  const joined = `/${parts.join('/')}`;
  return withBase(joined.endsWith('/') ? joined : `${joined}/`);
}

/** Resolve a dotted key like "home.hero.titleTop" from the dictionaries. */
export function t(lang: Lang, key: string): string {
  const dict = ui[lang] as unknown as Record<string, unknown>;
  const value = key.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object') {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, dict);
  return typeof value === 'string' ? value : key;
}

export function useTranslations(lang: Lang) {
  return (key: string) => t(lang, key);
}
