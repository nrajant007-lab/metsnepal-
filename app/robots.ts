import type { MetadataRoute } from 'next';

// Next.js serves this metadata route as /robots.txt.
export default function robots(): MetadataRoute.Robots {
  const internal = ['admin', 'api', 'account', 'cart', 'checkout', 'order-confirmation', 'auth', 'sign-in', 'thank-you'];
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Exact route and descendants only; do not block similarly named public pages.
      disallow: internal.flatMap(route => ['/' + route + '$', '/' + route + '/']),
    },
    sitemap: 'https://www.metsnepal.com/sitemap.xml',
  };
}
