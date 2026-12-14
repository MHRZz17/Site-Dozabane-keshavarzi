import type { Lang } from '../i18n/ui';
import { ui } from '../i18n/ui';

export interface Crumb {
  name: string;
  path: string;
}

const origin = (import.meta.env.SITE_ORIGIN ?? 'https://zarsa-agri.com').replace(/\/+$/, '');
const basePath = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');
const base = `${origin}${basePath}`;

export function organizationSchema(lang: Lang) {
  const copy = ui[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: copy.site.brandFull,
    alternateName: lang === 'fa' ? 'Zarsa Agri Tools' : 'ابزار کشاورزی زرسا',
    url: `${base}/${lang}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${base}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${base}/images/og-home.jpg`,
    email: copy.site.email,
    telephone: copy.site.phoneHref,
    foundingDate: '2009',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        lang === 'fa'
          ? 'خیابان صنعت ۱۲، پلاک ۴، شهرک صنعتی گلگون، جاده قدیم کرج'
          : 'No. 4, Sanat 12 St., Golkon Industrial Estate, Old Karaj Road',
      addressLocality: lang === 'fa' ? 'تهران' : 'Tehran',
      addressCountry: 'IR',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: copy.site.phoneHref,
      contactType: 'customer service',
      email: copy.site.email,
      availableLanguage: ['fa', 'en'],
    },
  };
}

export function websiteSchema(lang: Lang) {
  const copy = ui[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: `${base}/${lang}/`,
    name: copy.site.brandFull,
    description: copy.seo.home.description,
    inLanguage: lang === 'fa' ? 'fa-IR' : 'en-US',
    publisher: { '@id': `${base}/#organization` },
  };
}

export function localBusinessSchema(lang: Lang) {
  const copy = ui[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${base}/#localbusiness`,
    name: copy.site.brandFull,
    image: `${base}/images/og-home.jpg`,
    url: `${base}/${lang}/contact/`,
    telephone: copy.site.phoneHref,
    email: copy.site.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        lang === 'fa'
          ? 'خیابان صنعت ۱۲، پلاک ۴، شهرک صنعتی گلگون، جاده قدیم کرج'
          : 'No. 4, Sanat 12 St., Golkon Industrial Estate, Old Karaj Road',
      addressLocality: lang === 'fa' ? 'تهران' : 'Tehran',
      addressCountry: 'IR',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'],
        opens: '09:00',
        closes: '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Thursday',
        opens: '09:00',
        closes: '13:00',
      },
    ],
    parentOrganization: { '@id': `${base}/#organization` },
  };
}

export function breadcrumbSchema(lang: Lang, crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${origin}${crumb.path}`,
    })),
  };
}

export function itemListSchema(
  lang: Lang,
  name: string,
  items: { name: string; url: string; description?: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    inLanguage: lang === 'fa' ? 'fa-IR' : 'en-US',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: `${origin}${item.url}`,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}
