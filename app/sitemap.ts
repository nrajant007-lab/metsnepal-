import { getArticleSitemap } from '@/lib/blog';
import type { MetadataRoute } from 'next';
import { getProducts, getCategories, getBrands, previewCatalog } from '@/lib/db';
import { legalPages } from '@/lib/catalog';
import blogPaths from '@/lib/blog-sitemap-paths.json';
import { indexable, sitemapUrls, validSlug } from '@/lib/sitemap-pages';

// Read published data per request instead of freezing catalog URLs at build time.
export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 if (await previewCatalog()) return [];
 const [products, categories, brands] = await Promise.all([getProducts(), getCategories(), getBrands()]);
 const segment = (slug: string) => encodeURIComponent(slug);
 const entries: MetadataRoute.Sitemap = [...sitemapUrls([
  '/', '/oxygen-concentrator-price-in-nepal', '/oxygen-concentrator-rental-in-kathmandu-and-lalitpur', '/products', '/categories', '/brands', '/accessories', '/services',
  '/service-request', '/request-quote', '/about', '/contact',
  ...legalPages.map(([slug]) => '/' + slug),
  ...products.filter(p => p.published && indexable(p) && validSlug(p.slug)).map(p => '/products/' + segment(p.slug)),
  ...categories.filter(c => indexable(c) && validSlug(c.slug)).map(c => '/categories/' + segment(c.slug)),
  ...brands.filter(b => b.published && indexable(b) && validSlug(b.slug)).map(b => '/brands/' + segment(b.slug)),
  ...blogPaths.filter(path=>path!=='/blog'), '/blog',
 ]), ...getArticleSitemap()];
 return [...new Map(entries.map(entry=>[entry.url,entry])).values()];
}
