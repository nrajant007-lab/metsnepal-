import {readFileSync,writeFileSync} from 'node:fs';
const [slug,title]=process.argv.slice(2);
if(!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !title){console.error('Usage: node scripts/new-blog-article.mjs article-slug "Article title"');process.exit(1)}
const file=new URL('../content/blog/articles.json',import.meta.url);
const articles=JSON.parse(readFileSync(file,'utf8'));
if(articles.some(article=>article.slug===slug))throw new Error('That article slug already exists.');
articles.push({slug,title,excerpt:'',author:'',publishedAt:new Date().toISOString().slice(0,10),published:false,noindex:false,featuredImage:'',imageAlt:'',seoTitle:title,seoDescription:'',content:[]});
writeFileSync(file,JSON.stringify(articles,null,2)+'\n');
console.log('Draft created. Fill in the article fields and content, then set published to true only after review.');
