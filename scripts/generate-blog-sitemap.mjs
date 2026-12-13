import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
export function discoverBlogPages(root) {
 const paths = [];
 if (!existsSync(root)) return paths;
 const excluded = source => /(?:noindex|index\s*:\s*false|published\s*[:=]\s*false|draft\s*[:=]\s*true|(?:permanentRedirect|redirect|notFound)\s*\()/.test(source);
 function visit(dir, blocked) {
  const entries = readdirSync(dir, {withFileTypes:true});
  const layouts = entries.filter(e=>/^layout\.(tsx?|jsx?|mdx)$/.test(e.name)).map(e=>readFileSync(join(dir,e.name),'utf8')).join('\n');
  blocked ||= excluded(layouts);
  for (const e of entries) {
   if (e.isDirectory() && !e.name.startsWith('[') && !e.name.startsWith('@') && !e.name.startsWith('_')) visit(join(dir,e.name),blocked);
   if (e.isFile() && /^page\.(tsx?|jsx?|mdx)$/.test(e.name) && !blocked && !excluded(readFileSync(join(dir,e.name),'utf8'))) {
    const parts = relative(root, dir).split(sep).filter(p=>p && !p.startsWith('('));
    paths.push('/blog' + (parts.length ? '/' + parts.map(encodeURIComponent).join('/') : ''));
   }
  }
 }
 visit(root, false); return [...new Set(paths)].sort();
}
const project = resolve(import.meta.dirname, '..');
const rootLayouts = ['layout.tsx','layout.ts','layout.jsx','layout.js'].filter(f=>existsSync(join(project,'app',f))).map(f=>readFileSync(join(project,'app',f),'utf8')).join('\n');
const paths = /index\s*:\s*false/.test(rootLayouts) ? [] : discoverBlogPages(join(project,'app','blog'));
writeFileSync(join(project,'lib','blog-sitemap-paths.json'), JSON.stringify(paths,null,2)+'\n');
