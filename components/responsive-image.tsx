import type { ImgHTMLAttributes } from 'react';
import imageManifest from '@/lib/optimized-images.json';
type Variant={width:number;url:string};
const images:Record<string,{width:number;height:number;variants:Variant[];avif?:Variant[]}>=imageManifest;
type Preset='logo'|'category'|'service';
function imageSizes(src:string,preset?:Preset){
 if(preset==='logo')return '(max-width: 600px) 44px, (max-width: 1180px) 62px, 72px';
 const image=images[src];
 const ratio=image?image.width/image.height:1;
 if(preset==='service')return `(max-width: 600px) max(${Math.ceil(290*ratio)}px, calc(100vw - 36px)), (max-width: 900px) max(${Math.ceil(340*ratio)}px, calc(50vw - 41.5px)), (max-width: 1180px) max(${Math.ceil(400*ratio)}px, calc(50vw - 63px)), (max-width: 1360px) calc(50vw - 79px), 601px`;
 if(preset==='category'){
  const cover=/web-document-image[23]/.test(src);
  const slot=(width:string,height:number)=>cover?`max(${Math.ceil(height*ratio)}px, ${width})`:`min(${Math.ceil((height-(height===130?30:36))*ratio)}px, ${width})`;
  return cover?`(max-width: 600px) ${slot('calc(50vw - 26.5px)',130)}, (max-width: 900px) ${slot('calc(50vw - 37px)',173)}, (max-width: 1180px) ${slot('calc(25vw - 30.5px)',173)}, (max-width: 1360px) ${slot('calc(25vw - 38.5px)',173)}, 302px`:`(max-width: 600px) ${slot('calc(50vw - 56.5px)',130)}, (max-width: 900px) ${slot('calc(50vw - 73px)',173)}, (max-width: 1180px) ${slot('calc(25vw - 66.5px)',173)}, (max-width: 1360px) ${slot('calc(25vw - 74.5px)',173)}, ${Math.min(266,Math.ceil(137*ratio))}px`;
 }
 return '(max-width: 600px) calc(100vw - 36px), (max-width: 900px) 45vw, 320px';
}
// Explicit sizes keep the original layout while avoiding full-size downloads on phones.
export default function ResponsiveImage({src,alt,sizes,preset,...props}:ImgHTMLAttributes<HTMLImageElement> & {src:string;alt:string;preset?:Preset}) {
 sizes=sizes||imageSizes(src,preset);
 const image=images[src];
 if(!image)return <img src={src} alt={alt} sizes={sizes} decoding="async" {...props}/>;
 const fallback=image.variants.find(v=>v.width>=960)||image.variants.at(-1)!;
 const img=<img src={fallback.url} srcSet={image.variants.map(v=>`${v.url} ${v.width}w`).join(', ')} sizes={sizes} alt={alt} decoding="async" {...props}/>;
 return image.avif&&preset==='category'?<picture><source type="image/avif" srcSet={image.avif.map(v=>`${v.url} ${v.width}w`).join(', ')} sizes={sizes}/>{img}</picture>:img;
}
