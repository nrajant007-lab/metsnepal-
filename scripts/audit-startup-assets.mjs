import fs from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
const origin=process.env.AUDIT_ORIGIN||'https://www.metsnepal.com';
const html=await(await fetch(origin+'/')).text();
const scripts=[...new Set([...html.matchAll(/<script\b[^>]*\bsrc="([^\"]+)"/g)].map(m=>m[1]).filter(x=>x.startsWith('/_next/')))];
const styles=[...new Set([...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^\"]+)"/g)].map(m=>m[1]))];
const files=await Promise.all(scripts.map(async src=>{const r=await fetch(new URL(src,origin));const b=Buffer.from(await r.arrayBuffer());return {src,bytes:b.length,gzipBytes:gzipSync(b).length}}));
const data={origin,scripts:files,totalJsBytes:files.reduce((n,x)=>n+x.bytes,0),estimatedGzipJsBytes:files.reduce((n,x)=>n+x.gzipBytes,0),blockingStylesheets:styles,inlineStyles:[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(m=>({bytes:Buffer.byteLength(m[1])})),htmlBytes:Buffer.byteLength(html)};
await fs.mkdir('audit',{recursive:true});await fs.writeFile(`audit/startup-${process.env.AUDIT_NAME||'before'}.json`,JSON.stringify(data,null,2));console.log(JSON.stringify({...data,scripts:files.map(({src,gzipBytes})=>({src,gzipBytes}))},null,2));
