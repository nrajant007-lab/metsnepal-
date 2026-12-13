import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticle, articleCanonical } from '@/lib/blog';
import BlogArticleView from '@/components/blog-article';
export const dynamic='force-dynamic';
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const article=getArticle(slug);if(!article)notFound();const title=article.seoTitle||article.title,description=article.seoDescription||article.excerpt;return {title:{absolute:title},description,alternates:{canonical:articleCanonical(article)},robots:article.noindex?{index:false,follow:true}:undefined,openGraph:{type:'article',title,description,url:articleCanonical(article),publishedTime:article.publishedAt,modifiedTime:article.updatedAt,authors:[article.author],images:[{url:article.featuredImage,alt:article.imageAlt}]}};}
export default async function ArticlePage({params}:Props){const {slug}=await params;const article=getArticle(slug);if(!article)notFound();return <BlogArticleView article={article}/>;}
