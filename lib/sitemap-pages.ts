export const SITE_URL = 'https://www.metsnepal.com';
// Explicit indexability applies to records added by future content sources too.
export function indexable(record: {published?: boolean; noindex?: boolean; redirectTo?: string; robots?: {index?: boolean}}) {
 return record.published !== false && !record.noindex && !record.redirectTo && record.robots?.index !== false;
}
export function sitemapUrls(paths: string[]) {
 const urls = new Set<string>();
 for (const path of paths) {
  if (!path.startsWith('/') || path.startsWith('//') || /[?#\\]/.test(path)) continue;
  if (/^\/(admin|api|account|cart|checkout|order-confirmation|auth|sign-in|thank-you)(\/|$)/.test(path)) continue;
  const url = new URL(path, SITE_URL);
  if (url.origin !== SITE_URL || url.pathname.includes('//')) continue;
  urls.add(SITE_URL + (url.pathname === '/' ? '' : url.pathname.replace(/\/$/, '')));
 }
 return [...urls].map(url => ({url}));
}

export function validSlug(slug: string) { return !!slug && !/[\/?#]/.test(slug) && slug !== '.' && slug !== '..'; }
