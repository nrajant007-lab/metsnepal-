import { z } from 'zod';
import articleData from '@/content/blog/articles.json';
import { siteOrigin } from './catalog';
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.string().refine(value => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value, 'Use a real YYYY-MM-DD date');
const image = z.string().refine(value => /^\/(?!\/)[^\\]*$/.test(value) || /^https:\/\//.test(value), 'Use a local image path or HTTPS URL');
const block = z.discriminatedUnion('type', [
 z.object({type:z.literal('paragraph'),text:z.string().min(1),links:z.array(z.object({text:z.string().min(1),href:z.string().refine(value=>/^\/(?!\/)/.test(value)||/^https:\/\//.test(value),'Use a local path or HTTPS URL')})).optional()}),
 z.object({type:z.literal('heading'),text:z.string().min(1),level:z.union([z.literal(2),z.literal(3)]).optional()}),
 z.object({type:z.literal('list'),items:z.array(z.string().min(1)).min(1)}),
 z.object({type:z.literal('image'),src:image,alt:z.string().min(1),caption:z.string().optional()}),
]);
export const articleSchema = z.object({
 slug, title:z.string(), excerpt:z.string(), author:z.string(), authorType:z.enum(['Person','Organization']).optional(), publishedAt:date,
 updatedAt:date.optional(), published:z.boolean().default(false), noindex:z.boolean().default(false),
 featuredImage:z.string().default(''), featuredImageFit:z.enum(['cover','contain']).optional(), imageAlt:z.string().default(''),
 seoTitle:z.string().optional(), seoDescription:z.string().optional(),
 canonicalUrl:z.string().url().refine(value => value.startsWith('https://'), 'Canonical URL must use HTTPS').optional(),
 content:z.array(block),
}).superRefine((article,ctx)=>{
 if(article.published) {
  for(const key of ['title','excerpt','author','featuredImage','imageAlt'] as const) if(!article[key].trim()) ctx.addIssue({code:z.ZodIssueCode.custom,path:[key],message:'Required before publishing'});
  if(!article.content.length) ctx.addIssue({code:z.ZodIssueCode.custom,path:['content'],message:'Add article content before publishing'});
  if(!image.safeParse(article.featuredImage).success) ctx.addIssue({code:z.ZodIssueCode.custom,path:['featuredImage'],message:'Use a local image path or HTTPS URL'});
 }
});
export type BlogArticle = z.infer<typeof articleSchema>;
export function parseArticles(data:unknown):BlogArticle[] {
 const articles=z.array(articleSchema).parse(data);
 if(new Set(articles.map(a=>a.slug)).size!==articles.length) throw new Error('Blog article slugs must be unique');
 return articles;
}
export function getPublishedArticles(now=new Date()):BlogArticle[] {
 const today=now.toISOString().slice(0,10);
 return parseArticles(articleData).filter(a=>a.published && a.publishedAt<=today).sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)||a.slug.localeCompare(b.slug));
}
export function getArticle(slug:string) { return getPublishedArticles().find(a=>a.slug===slug); }
export function articleUrl(article:BlogArticle) { return siteOrigin+'/blog/'+article.slug; }
export function articleCanonical(article:BlogArticle) { return article.canonicalUrl || articleUrl(article); }
export function getArticleSitemap() {
 return getPublishedArticles().filter(a=>!a.noindex && articleCanonical(a)===articleUrl(a)).map(a=>({url:articleUrl(a),lastModified:a.updatedAt||a.publishedAt}));
}
export function formatArticleDate(value:string) { return new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z')); }
