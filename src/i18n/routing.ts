import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'fa', 'de'],
  defaultLocale: 'en',
  pathnames: {
    '/': '/',
    '/products': '/products',
    '/guide': '/guide',
    '/contact': '/contact',
    '/faq': '/faq',
  },
  localeDetection: true,
});