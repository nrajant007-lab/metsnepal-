import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
const manifest={};
await fs.mkdir('public/images/optimized',{recursive:true});
async function visit(dir){for(const entry of await fs.readdir(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory()){if(entry.name!=='optimized')await visit(file);continue}if(!/\.(png|jpe?g|webp)$/i.test(file))continue;const source=await fs.readFile(file),meta=await sharp(source).metadata();const hash=createHash('sha256').update(source).digest('hex').slice(0,10);const base=entry.name.replace(/\.[^.]+$/,'');
 const logo=entry.name==='mets-logo-web.webp';
 const categoryPhoto=/^web-document-image[23]\.jpeg$/.test(entry.name);
 const candidates=logo?[44,62,72,88,124,144,192,216,320]:[96,160,240,320,400,480,600,640,768,960,1448];
 const widths=[...new Set(candidates.filter(w=>w<meta.width).concat(Math.min(meta.width,1448)))].sort((a,b)=>a-b);
 const variants=[],avif=[];
 for(const width of widths){const url=`/images/optimized/${base}-${hash}-${width}.webp`;await sharp(source).rotate().resize({width,withoutEnlargement:true}).webp({quality:82,effort:5}).toFile('public'+url);variants.push({width,url});
  if(categoryPhoto){const url=`/images/optimized/${base}-${hash}-avif60-${width}.avif`;await sharp(source).rotate().resize({width,withoutEnlargement:true}).avif({quality:60,effort:6}).toFile('public'+url);avif.push({width,url})}
 }
 manifest['/'+file.replaceAll('\\','/').replace(/^public\//,'')]={width:meta.width,height:meta.height,variants,...(avif.length?{avif}:{})}
}}
await visit('public/images');await fs.writeFile('lib/optimized-images.json',JSON.stringify(manifest,null,2)+'\n');console.log(`Optimized ${Object.keys(manifest).length} images; original files retained.`);
