'use client';
import {Link} from '@/components/link';
import {ArrowUpRight, Minus, Plus, ShoppingCart} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useStore} from './store-context';
import type {Product} from '@/lib/store/data';

const saveCatalogPosition = () => {
    try {
        sessionStorage.setItem('ican-detail-catalog-scroll', JSON.stringify({
            url: window.location.pathname + window.location.search,
            y: window.scrollY,
        }));
    } catch {
        // Navigation still works if session storage is unavailable.
    }
};

export function ProductCard({product}: { product: Product }) {
    const {t, local, addToCart, cart, setCartQuantity} = useStore();
    const quantity = cart.find(item => item.product.id === product.id)?.quantity ?? 0;
    const price = new Intl.NumberFormat('uz-UZ').format(Number(String(product.price).replace(/[^0-9.]/g,'')) || 0);

    return <article className="product-card">
        <Link to="/products/$product" params={{product: product.id}} className="product-image" aria-label={local(product.name)} onClick={saveCatalogPosition}>
            <img src={product.image} alt={local(product.name)} width={512} height={512} loading="lazy"/>
            {product.isNew && <span className="product-badge">{t('YANGI', 'НОВИНКА')}</span>}
        </Link>
        <div className="product-info">
            <span className="product-brand">{product.brand}</span>
            <h3>{local(product.name)}</h3>
            <p className="product-description">{local(product.description)}</p>
            <div className="product-price">{price} so‘m</div>
            <div className="product-card-actions">
                <Button asChild variant="detail" size="sm" className="product-detail-button">
                    <Link to="/products/$product" params={{product: product.id}} onClick={saveCatalogPosition}>{t('Batafsil', 'Подробнее')}<ArrowUpRight size={14}/></Link>
                </Button>
                {quantity > 0 ? <div className="product-quantity-control" aria-label={t('Savatdagi mahsulot soni', 'Количество товара в корзине')}>
                    <button type="button" aria-label={t('Kamaytirish', 'Уменьшить')} onClick={() => setCartQuantity(product.id, quantity - 1)}><Minus size={15}/></button>
                    <span aria-live="polite">{quantity}</span>
                    <button type="button" aria-label={t('Ko‘paytirish', 'Увеличить')} onClick={() => setCartQuantity(product.id, quantity + 1)}><Plus size={15}/></button>
                </div> : <button type="button" className="product-add-button" onClick={() => addToCart(product)}>
                    <ShoppingCart size={16}/><span>{t('Savatchaga', 'В корзину')}</span>
                </button>}
            </div>
        </div>
    </article>;
}
