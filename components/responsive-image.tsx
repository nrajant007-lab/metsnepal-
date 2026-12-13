import type { ImgHTMLAttributes } from 'react';
import imageManifest from '@/lib/optimized-images.json';
type Variant={width:number;url:string};
const images:Record<string,{width:number;height:number;variants:Variant[]}>=imageManifest;
// Explicit sizes keep the original layout while avoiding full-size downloads on phones.
export default function ResponsiveImage({src,alt,sizes='(max-width: 600px) calc(100vw - 36px), (max-width: 900px) 45vw, 320px',...props}:ImgHTMLAttributes<HTMLImageElement> & {src:string;alt:string}) {
 const image=images[src];
 if(!image)return <img src={src} alt={alt} sizes={sizes} decoding="async" {...props}/>;
 const fallback=image.variants.find(v=>v.width>=960)||image.variants.at(-1)!;
 return <img src={fallback.url} srcSet={image.variants.map(v=>`${v.url} ${v.width}w`).join(', ')} sizes={sizes} alt={alt} decoding="async" {...props}/>;
}
