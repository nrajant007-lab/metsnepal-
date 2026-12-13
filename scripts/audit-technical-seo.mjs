import fs from 'node:fs/promises';
const origin=process.env.AUDIT_ORIGIN||'https://www.metsnepal.com';
const get=async path=>{const r=await fetch(new URL(path,origin),{redirect:'manual',signal:AbortSignal.timeout(30000)});return {status:r.status,headers:Object.fromEntries(r.headers),body:await r.text()}};
const sitemap=await get('/sitemap.xml'),robots=await get('/robots.txt');
const urls=[...new Set([...sitemap.body.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]))];
const attr=(tag,name)=>tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`,'i'))?.[1];
let cursor=0;const pages=[];const assets=new Set(),links=new Set();
await Promise.all(Array.from({length:5},async()=>{while(cursor<urls.length){const url=urls[cursor++];try{const r=await get(new URL(url).pathname);const h=r.body;const tags=h.match(/<meta\b[^>]*>/gi)||[];
const images=(h.match(/<img\b[^>]*>/gi)||[]).map(t=>({src:attr(t,'src'),alt:attr(t,'alt'),loading:attr(t,'loading'),srcset:attr(t,'srcset')}));
for(const i of images)if(i.src?.startsWith('/'))assets.add(i.src);
for(const tag of h.match(/<a\b[^>]*>/gi)||[]){const href=attr(tag,'href');if(href?.startsWith('/')&&!href.startsWith('//'))links.add(href.split(/[?#]/)[0])}
const canonical=attr((h.match(/<link\b[^>]*rel="canonical"[^>]*>/i)||[])[0]||'','href');
const headings=[...h.matchAll(/<h([1-6])\b[^>]*>(.*?)<\/h\1>/gs)].map(m=>({level:+m[1],text:m[2].replace(/<[^>]+>/g,'')}));
const schemas=[...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>{try{return JSON.parse(m[1])}catch{return 'INVALID'}});
pages.push({url,status:r.status,title:h.match(/<title>(.*?)<\/title>/s)?.[1],description:attr(tags.find(t=>attr(t,'name')==='description')||'','content'),canonical,robots:tags.filter(t=>['robots','googlebot'].includes(attr(t,'name'))).map(t=>attr(t,'content')),h1:headings.filter(x=>x.level===1).length,headingSkips:headings.filter((x,i)=>i&&x.level>headings[i-1].level+1),images,schemas,scripts:(h.match(/<script\b[^>]*src="[^"]+"[^>]*>/g)||[]).map(t=>attr(t,'src'))});
}catch(e){pages.push({url,error:e.message})}}}));
const assetResults=[];for(const path of assets){try{const r=await fetch(origin+path,{signal:AbortSignal.timeout(20000)});const b=await r.arrayBuffer();assetResults.push({path,status:r.status,bytes:b.byteLength,type:r.headers.get('content-type'),cache:r.headers.get('cache-control')})}catch(e){assetResults.push({path,error:e.message})}}
const extra=[];for(const path of [...links].filter(p=>p&&!urls.includes(origin+p)&&!['/cart','/checkout','/account'].includes(p))){const r=await get(path);extra.push({path,status:r.status,location:r.headers.location})}
const probes=[];for(const path of ['/nonexistent-seo-audit-page','/llms.txt','/.well-known/agent-resource-discovery','/robots.txt','/sitemap.xml']){const r=await get(path);probes.push({path,status:r.status,headers:r.headers,body:path.includes('well-known')||path==='/llms.txt'?r.body.slice(0,2000):undefined})}
const report={date:new Date().toISOString(),origin,sitemap:{status:sitemap.status,urls:urls.length,foreign:urls.filter(u=>!u.startsWith(origin))},robots:robots.body,pages:pages.sort((a,b)=>a.url.localeCompare(b.url)),assets:assetResults.sort((a,b)=>b.bytes-a.bytes),extra,probes};
await fs.mkdir('audit',{recursive:true});await fs.writeFile(`audit/${process.env.AUDIT_NAME||'before'}.json`,JSON.stringify(report,null,2));
console.log(JSON.stringify({pages:pages.length,issues:pages.filter(p=>p.status!==200||p.h1!==1||!p.description||!p.canonical||p.headingSkips?.length||p.robots?.some(x=>x.includes('noindex'))).map(({url,status,h1,headingSkips})=>({url,status,h1,headingSkips})),largestAssets:report.assets.slice(0,5),extra,probes:probes.map(({path,status})=>({path,status}))},null,2));
