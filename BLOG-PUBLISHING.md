# Publishing articles with Codex

The blog is at https://www.metsnepal.com/blog. It currently has no published articles. Drafts and future-dated articles show a not-found page and do not appear in the listing or sitemap. Next.js may stream that response with HTTP 200 and a noindex directive; the article content is never returned.

## Ask Codex

“Create a draft blog article titled [title] from this approved text: [text]. Use author [name] and featured image [path]. Add SEO metadata. Keep it unpublished for review.”

After review: “Publish the approved article [slug] on www.metsnepal.com and verify the article, metadata and sitemap.”

## Content file and optional draft command

Edit content/blog/articles.json. This is the single article library; each object represents an article. Optionally create a draft:

    node scripts/new-blog-article.mjs my-article-slug "My article title"

Use authorType: "Organization" for a business/team author, or "Person" for an individual. Set featuredImageFit to "contain" to show a complete product photo without cropping; the default is "cover".

Fill in title, excerpt, author, publishedAt (real YYYY-MM-DD date, UTC publication day), featuredImage and descriptive imageAlt. Place optimized article images under public/images/blog/ and reference /images/blog/filename.webp. Never overwrite unrelated images.

content is an array of safe blocks:

    { "type": "paragraph", "text": "Approved paragraph text" }
    { "type": "heading", "text": "Section heading" }
    { "type": "list", "items": ["First point", "Second point"] }
    { "type": "image", "src": "/images/blog/photo.webp", "alt": "Description", "caption": "Optional caption" }

No raw HTML, scripts, or executable MDX is used. All text is rendered safely by React. Heading blocks default to H2; add "level": 3 for a subsection or FAQ question. The article title is the only H1. Paragraph blocks may include a links array of {"text":"Visible phrase","href":"/contact"} entries to link matching phrases; only local paths and HTTPS URLs are accepted.

Set individual seoTitle and seoDescription (empty/missing values fall back to the title/excerpt). The canonical URL defaults to https://www.metsnepal.com/blog/[slug]. Only supply canonicalUrl if a different HTTPS canonical is intentionally required; externally canonicalized articles are omitted from the sitemap. Set noindex:true to exclude an article from search indexing and the sitemap. Published noindex articles remain viewable.

Set published:true only after the article, author, date, SEO text and featured image are approved. Publication requires all visible fields and nonempty content. A future publication date keeps it hidden until that UTC date, after the content version has been deployed. Use updatedAt for a real significant revision date. Keep slugs stable to preserve existing links.

## Verify and deploy

    node scripts/test-blog.mjs
    $env:VERCEL='1'
    node scripts/run-framework.mjs build

Review the listing, article layout, mobile view, title, description, canonical, author/date and image. Verify drafts remain hidden. Commit only approved files and push to the main branch of nrajant007-lab/metsnepal-. Vercel project nirajan5/metsnepal-t3vr deploys to www.metsnepal.com. Wait for Ready and verify the live article and sitemap.

Published articles are read by app/blog/page.tsx, app/blog/[slug]/page.tsx and app/sitemap.ts from this content file. New published articles automatically enter the sitemap as part of the normal code deployment; no manual XML edit is needed. A source-file edit still requires deployment. Do not add a conflicting public/sitemap.xml file.

Only publish real, approved content. Confirm manufacturer/model statements before publishing technical or health-related guidance. No sample article is published by this setup.
