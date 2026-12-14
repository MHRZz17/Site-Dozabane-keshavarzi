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

export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split('/');
  if (isLang(maybeLang)) return maybeLang;
  return defaultLang;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'fa' ? 'en' : 'fa';
}

/** `${lang}/path/` without a leading slash, trailing slash enforced. */
export function route(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}

export function absoluteUrl(path: string, site: string): string {
  return new URL(path, site).toString();
}

/** Swap the language segment of a pathname while keeping the same page. */
export function switchLangPath(pathname: string, target: Lang): string {
  const parts = pathname.split('/').filter(Boolean);
  if (isLang(parts[0])) {
    parts[0] = target;
  } else {
    parts.unshift(target);
  }
  const joined = `/${parts.join('/')}`;
  return joined.endsWith('/') ? joined : `${joined}/`;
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
