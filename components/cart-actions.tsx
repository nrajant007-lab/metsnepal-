'use client';
import {useState} from 'react';
import {ShoppingBag} from 'lucide-react';
import {toast} from 'sonner';
import {trackMetaEvent} from '@/lib/meta-events';
import type {Product} from '@/lib/catalog';
export async function addToCart(productId: string, quantity = 1) { const res = await fetch('/api/cart', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productId, quantity }) }); const data: any = await res.json(); if (!res.ok)
    throw new Error(data.error || 'Unable to update your cart. Please try again.'); trackMetaEvent('AddToCart'); window.dispatchEvent(new Event('cart-updated')); return data; }
export function AddButton({ product, quantity = 1, buyNow = false }: {
    product: Pick<Product, 'id'>;
    quantity?: number;
    buyNow?: boolean;
}) { const [busy, setBusy] = useState(false); return <button disabled={busy} className={'btn ' + (buyNow ? 'outline' : '')} onClick={async () => { setBusy(true); try {
    await addToCart(product.id, quantity);
    if (buyNow)
        location.href = '/checkout';
    else
        toast.success('Added to cart', { action: { label: 'View cart', onClick: () => location.href = '/cart' } });
}
catch (e) {
    toast.error((e as Error).message);
}
finally {
    setBusy(false);
} }}><ShoppingBag size={16}/>{busy ? 'Adding…' : buyNow ? 'Buy Now' : 'Add to Cart'}</button>; }
