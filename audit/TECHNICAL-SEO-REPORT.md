# METS Nepal technical SEO audit

Production: https://www.metsnepal.com
Audit date: 13 December 2026 (Nepal time).

## Findings and changes

| Area | Initial finding | Change / result |
|---|---|---|
| Homepage LCP image | 1,671,326-byte PNG | Same image in responsive WebP: 9,380–63,680 bytes; eager/high-priority loading retained. |
| Other images | Service image 495,748 bytes; large catalogue and article images | 39 originals have 97 compressed variants; originals retained. Below-fold lazy loading and dimensions retained. |
| Fonts | Three local TTF files, 285,756 bytes combined | One self-hosted Manrope Latin WOFF2, 24,532 bytes, with preload and font-display:swap; license included. |
| Asset caching | Images revalidated on each visit | Content-hashed optimized images receive one-year immutable caching; font caching improved. |
| JavaScript | Shared catch-all route imports catalogue, product detail, cart and checkout | Separate dynamic component imports; rendering remains server accessible. Existing tracking unchanged. |
| Headings | 18 product pages had duplicate H1s; homepage, services and contact had heading skips | One H1 per page; meaningful section headings and card levels corrected while retaining their visual sizes. |
| Metadata | 28 pages shared a generic description | Page-specific descriptions for catalogue, categories, brands, company and policy pages; unique public titles and descriptions. |
| Internal links | Malformed AirSep/CAIRE brand slug contained a slash and was absent from sitemap | `/brands/airsep-caire` added through the existing dynamic system; old malformed URL permanently redirects. |
| Indexability | Existing public canonicals and robots rules correct | Retained. Thank-you page now explicitly noindex; private/admin noindex preserved. |
| HTTP errors | Missing URLs returned 200 with noindex | Route validity checked before rendering; removed global loading boundary that committed success headers early. Verification recorded below. |
| Accessibility | Insufficient contrast in secondary text; generic product detail labels | Darkened secondary text within the existing blue/grey palette; product-specific accessible labels; reduced-motion preference respected. |
| Responsive layout | Header navigation could become crowded at intermediate widths | Earlier mobile-menu breakpoint, safe shrinking and wrapping for long text/tables. |
| Forms | Contact/service submit handlers exited before sending to existing endpoint | Connected both to existing email handler; errors preserve typed details. No recipient/backend changes. |
| Structured data | Organization, Product, BreadcrumbList and BlogPosting already present | Accurate Store business details; absolute blog image URLs and publisher added. Existing product/breadcrumb data retained; no ratings or credentials invented. |
| Agent resources | Missing resource URLs returned HTML success pages | Added concise `/llms.txt`; unimplemented resources should return actual 404 rather than misleading HTML. No unsupported ARD manifest fabricated. |
| HTTPS | HTTP and apex domain redirect to preferred HTTPS www domain; HSTS enabled | Verified; no DNS or hosting changes needed. |

## Verification

Build and TypeScript passed. Blog publication/sitemap regression checks passed. Public HTML contains content, headings, metadata and structured data without requiring client JavaScript. All meaningful images already had alt text; this was preserved, with empty alt retained for decorative images.

The sitemap grows automatically through its existing published product/category/brand and blog sources. Its implementation and robots.txt rules were not recreated.

Local production verification passed for 53 sitemap pages: HTTP 200, one H1, no heading skips, unique titles/descriptions, matching canonicals, no accidental noindex, working image assets and parseable JSON-LD. Missing page/product/article URLs return HTTP 404. The legacy brand URL returns HTTP 308. Cart, checkout, admin and thank-you pages have noindex. Invalid quote/contact/service submissions return validation errors before email delivery.

Browser testing covered eight page templates (home, catalogue, product, services, contact, service form, blog listing and article) at 360, 768, 1024 and 1440 CSS pixels: 32 checks, no horizontal overflow. Mobile menu navigation and catalogue search worked. A mobile screenshot confirmed the original blue/white branding and page layout remain recognizable. Full keyboard, screen reader and physical-device tests were not performed.

Final live verification will be recorded after deployment.

## Items requiring manual verification

- Re-run PageSpeed Insights on mobile after deployment. The supplied baseline was Performance 75 / LCP 11.0 seconds. Asset byte savings are measured; they are not a new Lighthouse score or real-user Core Web Vitals result.
- Confirm real email receipt for contact, service and quote forms using your own test inquiry. Automated checks intentionally avoid sending email.
- GA4 was absent from the observed homepage script list and source. Existing Meta tracking was preserved. Verify the intended GA4 property, consent setup and Realtime/DebugView before making separate tracking changes.
- Use Google's Rich Results Test and Search Console to review schema eligibility and indexing. Valid JSON-LD does not guarantee a rich result; quote-only products have no invented offers or reviews.
- Physical-device, assistive-technology and full keyboard testing remain useful beyond the browser viewport checks. Real-user Core Web Vitals require field data over time.

## Future image updates

Run `node scripts/optimize-images.mjs` after adding or replacing local images, then build and publish the updated manifest and files. Unlisted future images fall back to their original path. Published blog articles continue to use the existing sitemap system.

Evidence: `before.json`, `local.json`, and the final live crawl in this directory. Reusable crawl and assertions: `scripts/audit-technical-seo.mjs` and `scripts/verify-technical-seo.mjs`.

References: [Next.js metadata streaming configuration](https://nextjs.org/docs/app/api-reference/config/next-config-js/htmlLimitedBots), [Chrome Lighthouse llms.txt guidance](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt).
