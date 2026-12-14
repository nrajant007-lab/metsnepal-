import type { Product } from './catalog';
export const currency = (n: number) => new Intl.NumberFormat('en-NP', { style: 'currency', currency: 'NPR', maximumFractionDigits: 0 }).format(n);
export const priceOf = (p: Product) => p.salePrice ?? p.price;
