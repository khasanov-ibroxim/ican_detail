'use client';
import {useState} from 'react';
import {Link} from '@/components/link';
import {Check, ArrowRight, ShoppingCart} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {products, categories, type Product as ProductType} from '@/lib/store/data';
import {useStore} from '@/components/store/store-context';
import {ProductCard} from '@/components/store/product-card';

export default function Product({p}: { p: ProductType }) {
    const {t, local, addToCart} = useStore();
    const cat = categories.find(c => c.slug === p.category);
    const gallery = p.images?.length ? p.images : [p.image];
    const [activeImage, setActiveImage] = useState(gallery[0]);
    const features = p.features?.length ? p.features : [
        {uz: 'Avtomobil parvarishi uchun', ru: 'Для ухода за автомобилем'},
        {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}
    ];

    return <main className="page-main page-enter">
        <div className="shell">
            <div className="breadcrumbs"><Link to="/">{t('Bosh sahifa', 'Главная')}</Link><span>/</span><Link
                to="/catalog">{t('Katalog', 'Каталог')}</Link><span>/</span><span>{local(p.name)}</span></div>
            <div className="detail-layout">
                <div className="detail-gallery">
                    <div className="detail-image"><img src={activeImage} alt={local(p.name)} width={720} height={720}/></div>
                    {gallery.length > 1 && <div className="detail-thumbs" aria-label={t('Mahsulot rasmlari', 'Фотографии товара')}>
                        {gallery.map((src, index) => <button
                            key={src}
                            type="button"
                            className={activeImage === src ? 'detail-thumb active' : 'detail-thumb'}
                            onClick={() => setActiveImage(src)}
                            aria-label={t('Rasm', 'Фото') + ' ' + (index + 1)}
                            aria-pressed={activeImage === src}>
                            <img src={src} alt={p.name + ' ' + (index + 1)} width={90} height={90}/>
                        </button>)}
                    </div>}
                </div>
                <div className="detail-body">
                    <p className="eyebrow">{p.brand}</p>
                    <h1>{local(p.name)}</h1>
                    <p>{local(p.description)}</p>
                    <p className="mt-5 text-2xl font-extrabold text-[#0177FF]">{new Intl.NumberFormat('uz-UZ').format(Number(String(p.price).replace(/[^0-9.]/g,''))||0)} so‘m</p>
                    <ul>
                        {features.map((feature, index) => <li key={index}><Check size={17}/>{local(feature)}</li>)}
                    </ul>
                    <div className="spec-row"><span>{t('Brend', 'Бренд')}</span><strong>{p.brand}</strong></div>
                    <div className="spec-row"><span>{t('Kategoriya', 'Категория')}</span><strong>{cat ? local(cat.name) : p.category}</strong></div>
                    <div className="spec-row"><span>{t('Hajm / o‘lcham', 'Объём / размер')}</span><strong>{p.size || '—'}</strong></div>
                    <div className="spec-row"><span>{t('Mahsulot kodi', 'Код товара')}</span><strong>{p.id}</strong></div>
                    <div className="mt-7 flex flex-wrap gap-3"><Button type="button" variant="detail" onClick={()=>addToCart(p)}><ShoppingCart/>{t('Savatchaga qo‘shish','Добавить в корзину')}</Button><Button variant="glass" asChild><Link to={`/contact?product=${encodeURIComponent(local(p.name))}`}>{t('Savol berish','Задать вопрос')}<ArrowRight/></Link></Button></div>
                </div>
            </div>
            <details className="faq-item" open>
                <summary>{t('Foydalanish bo‘yicha tavsiyalar', 'Рекомендации по использованию')}</summary>
                <p>{t('Ishlatishdan oldin mahsulot qadoqidagi ko‘rsatmalarni o‘qing. Yuzaga mosligini kichik, ko‘rinmaydigan joyda tekshiring va ishlab chiqaruvchi tavsiyalariga amal qiling.', 'Перед использованием ознакомьтесь с инструкцией на упаковке. Проверьте совместимость на небольшом незаметном участке и следуйте рекомендациям производителя.')}</p>
            </details>
            <section className="section">
                <div className="section-heading"><h2>{t('Sizga yoqishi mumkin', 'Вам также может понравиться')}</h2></div>
                <div className="product-grid">{products.filter(v => v.id !== p.id && v.category === p.category).slice(0, 4).map(v => <ProductCard
                    key={v.id} product={v}/>)}</div>
            </section>
        </div>
    </main>;
}
