import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const base=process.env.AUDIT_ORIGIN||'http://127.0.0.1:3102';
const audit=JSON.parse(await fs.readFile(`audit/${process.env.AUDIT_NAME||'local'}.json`,'utf8'));
for(const p of audit.pages){assert.equal(p.status,200,p.url);assert.equal(p.h1,1,p.url);assert.ok(p.title&&p.description,p.url);assert.equal(p.canonical,p.url,p.url);assert.ok(!p.robots.some(x=>x.includes('noindex')),p.url);assert.equal(p.headingSkips.length,0,p.url);assert.ok(p.schemas.every(s=>s!=='INVALID'),p.url)}
assert.ok(audit.assets.every(a=>a.status===200));
assert.ok(audit.robots.includes('Sitemap: https://www.metsnepal.com/sitemap.xml'));
for(const path of ['/nonexistent-seo-audit-page','/products/does-not-exist','/blog/does-not-exist','/.well-known/agent-resource-discovery'])assert.equal((await fetch(base+path)).status,404,path);
const redirect=await fetch(base+'/brands/airsep-/-caire',{redirect:'manual'});assert.equal(redirect.status,308);assert.ok(redirect.headers.get('location')?.endsWith('/brands/airsep-caire'));
for(const path of ['/cart','/checkout','/thank-you','/admin']){const r=await fetch(base+path);const html=await r.text();assert.ok(/noindex/.test(html),path)}
// Invalid requests fail before SMTP, so these checks never send email.
for(const path of ['/api/quotation','/api/email/contact','/api/email/service']){const r=await fetch(base+path,{method:'POST',headers:{origin:base.replace('127.0.0.1','localhost'),'Content-Type':'application/json'},body:'{}'});assert.equal(r.status,400,path)}
console.log(`PASS: ${audit.pages.length} public pages; canonical URLs, metadata, headings, indexability, assets, JSON-LD, 404s, redirect, private noindex and form validation.`);
