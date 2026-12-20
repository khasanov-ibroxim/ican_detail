'use client';
import {Link} from '@/components/link';
import {ArrowUpRight, ShoppingCart, Check} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useStore} from './store-context';
import type {Product} from '@/lib/store/data';

export function ProductCard({product}: { product: Product }) {
    const {t, local, addToCart} = useStore();
    return <article className="product-card"><Link to="/products/$product" params={{product: product.id}}
                                                   className="product-image" aria-label={local(product.name)}><img
        src={product.image} alt={local(product.name)} width={512} height={512} loading="lazy"/>{product.isNew &&
        <span className="product-badge">{t('YANGI', 'НОВИНКА')}</span>}</Link>
        <div className="product-info"><span className="product-brand">{product.brand}</span><h3>{local(product.name)}</h3>
            <p>{local(product.description)}</p><Button asChild variant="detail" size="sm"><Link to="/products/$product"
                                                                                                params={{product: product.id}}>{t('Batafsil', 'Подробнее')}<ArrowUpRight
                size={13}/></Link></Button><Button type="button" variant="detail" size="sm" className="mt-2 w-full" onClick={()=>addToCart(product)}><ShoppingCart size={14}/>{t('Savatchaga','В корзину')}</Button></div>
    </article>;
}
