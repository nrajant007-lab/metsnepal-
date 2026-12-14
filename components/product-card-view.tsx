import Link from 'next/link';
import ResponsiveImage from './responsive-image';
import {MessageCircle} from 'lucide-react';
import {AddButton} from './cart-actions';
import type {Product} from '@/lib/catalog';
import {currency,priceOf} from '@/lib/product-pricing';
export default function ProductCardView({ productWa, product: p, reference = false, headingLevel = 3 }: {
    product: Product; productWa:(name:string)=>string;
    reference?: boolean;
    headingLevel?: 2 | 3;
}) { const Heading = headingLevel === 2 ? 'h2' : 'h3';  return <article className="product-card"><Link href={reference ? `/request-quote?product=${encodeURIComponent(p.name)}` : `/products/${p.slug}`} className="product-photo"><ResponsiveImage src={p.images[0]} alt={p.name} loading="lazy" width="360" height="280"/><span className="tag">{reference ? 'Product inquiry' : p.availability}</span></Link><div className="product-info"><span className="brand-label">{p.brand}</span><Heading className="product-card-title"><Link href={reference ? `/request-quote?product=${encodeURIComponent(p.name)}` : `/products/${p.slug}`}>{p.name}</Link></Heading><p>{p.shortDescription}</p><strong className="price">{priceOf(p) === null ? 'Request Price' : currency(priceOf(p)!)}</strong><small>Contact for current price and availability</small><div className="product-buttons">{reference ? <Link className="btn" href={`/request-quote?product=${encodeURIComponent(p.name)}`}>Request a Quote</Link> : <AddButton product={{id:p.id}}/>}<a className="icon-btn wa-inquiry" href={productWa(p.name)} aria-label={`Ask about ${p.name} on WhatsApp`}><MessageCircle size={20}/></a></div>{!reference && <Link className="details-link" aria-label={`View details of ${p.name}`} href={`/products/${p.slug}`}>View Details</Link>}</div></article>; }
