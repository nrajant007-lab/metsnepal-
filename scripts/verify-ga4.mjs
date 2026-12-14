import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';

const source=await fs.readFile('components/google-analytics.tsx','utf8');
const id='G-XBKJ65RX80';
const bootstrap=source.match(/googleAnalyticsBootstrap = `([\s\S]*?)`;/)[1].replace('${GA_MEASUREMENT_ID}',id);
const context={window:{},Date};vm.createContext(context);
// Model the browser global scope without executing Google's third-party library.
context.window=context;vm.runInContext(bootstrap,context);
const commands=context.dataLayer.map(args=>Array.from(args));
assert.equal(commands[0][0],'consent');
assert.equal(commands[0][2].analytics_storage,'denied');
assert.equal(commands[0][2].ad_user_data,'denied');
assert.equal(commands.filter(c=>c[0]==='config').length,1);
assert.equal(commands.find(c=>c[0]==='config')[1],id);
assert.ok(!commands.some(c=>c[0]==='event'&&c[1]==='page_view'),'No duplicate manual page views');
assert.equal(commands.find(c=>c[0]==='config')[2].allow_user_provided_data,false);

const origin=process.env.AUDIT_ORIGIN||'http://127.0.0.1:3102';
const sitemap=await fetch(origin+'/sitemap.xml').then(r=>r.text());
const paths=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
const results=[];let cursor=0;
await Promise.all(Array.from({length:5},async()=>{while(cursor<paths.length){const path=paths[cursor++];const r=await fetch(origin+path);const html=await r.text();assert.equal(r.status,200,path);for(const marker of ['mets-ga4-config','mets-ga4-library',id,'analytics_storage'])assert.ok(html.includes(marker),`${path}: missing ${marker}`);assert.ok(!html.includes('gtm.js?id=GTM-5W233CVD'),`${path}: duplicate GTM snippet`);results.push({path,status:r.status,ga4:true});}}));
await fs.writeFile(`audit/ga4-${origin.includes('localhost')||origin.includes('127.0.0.1')?'local':'live'}.json`,JSON.stringify({origin,date:new Date().toISOString(),pages:results,bootstrap:'passed'},null,2));
console.log(`PASS: consent before config; one config, no manual duplicate page_view; shared GA4 integration present on ${results.length} public pages.`);
