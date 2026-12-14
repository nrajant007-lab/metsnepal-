'use client';
import type {Product} from '@/lib/catalog';
import ProductCardView from './product-card-view';
import {useContact} from './company-provider';
export {AddButton,addToCart} from './cart-actions';
export function ProductCard(props:{product:Product;reference?:boolean;headingLevel?:2|3}) {const {productWa}=useContact();return <ProductCardView {...props} productWa={productWa}/>;}
