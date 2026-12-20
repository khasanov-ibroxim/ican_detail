'use client';

import { useEffect, useState } from 'react';
import { Link } from '@/components/link';
import { Search, SlidersHorizontal, PackageSearch, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from './product-card';
import { useStore } from './store-context';
import { products, categories, brands, filterProducts } from '@/lib/store/data';

const CATALOG_SCROLL_KEY = 'ican-detail-catalog-scroll';

export function CatalogView({ category = '', brand = '', searchMode = false }: { category?: string; brand?: string; searchMode?: boolean }) {
    const { t, local } = useStore();
    const [query, setQuery] = useState('');
    const [selectedCategory, setCategory] = useState(category);
    const [selectedBrand, setBrand] = useState(brand);
    const [sort, setSort] = useState('popular');
    const [showFilters, setShowFilters] = useState(false);
    const [onlyNew, setOnlyNew] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        setQuery(params.get('q') || '');
        setCategory(params.get('category') || category);
        setBrand(params.get('brand') || brand);
        setSort(params.get('sort') || 'popular');
        setOnlyNew(params.get('new') === '1');
        setReady(true);
    }, [category, brand]);

    // Restore the exact catalog position when returning from a product page.
    useEffect(() => {
        const restoreCatalogPosition = () => {
            try {
                const saved = sessionStorage.getItem(CATALOG_SCROLL_KEY);
                if (!saved) return;
                const position = JSON.parse(saved) as { url?: string; y?: number };
                if (position.url !== window.location.pathname + window.location.search || typeof position.y !== 'number') return;
                const y = position.y;
                requestAnimationFrame(() => {
                    window.scrollTo(0, y);
                    requestAnimationFrame(() => window.scrollTo(0, y));
                });
                window.setTimeout(() => window.scrollTo(0, y), 120);
            } catch {
                // Ignore unavailable session storage or invalid saved positions.
            }
        };
        window.addEventListener('popstate', restoreCatalogPosition);
        window.addEventListener('pageshow', restoreCatalogPosition);
        return () => {
            window.removeEventListener('popstate', restoreCatalogPosition);
            window.removeEventListener('pageshow', restoreCatalogPosition);
        };
    }, []);

    useEffect(() => {
        if (!ready) return;
        const params = new URLSearchParams();
        if (query) params.set('q', query);
        if (selectedCategory) params.set('category', selectedCategory);
        if (selectedBrand) params.set('brand', selectedBrand);
        if (sort !== 'popular') params.set('sort', sort);
        if (onlyNew) params.set('new', '1');
        const qs = params.toString();
        window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
    }, [query, selectedCategory, selectedBrand, sort, onlyNew, ready]);

    const cat = categories.find(c => c.slug === selectedCategory);
    const title = cat
        ? local(cat.name)
        : brand || t(searchMode ? 'Qidirish' : 'Mahsulotlar katalogi', searchMode ? 'Поиск' : 'Каталог товаров');

    // Keep the source array order stable; never shuffle products during render or page visits.
    const result = filterProducts(products, query, selectedCategory, selectedBrand, sort)
        .filter(p => !onlyNew || p.isNew);

    const reset = () => {
        setCategory('');
        setBrand('');
        setOnlyNew(false);
        setQuery('');
        setSort('popular');
    };

    return (
        <main className="page-main page-enter">
            <div className="shell">
                <div className="breadcrumbs">
                    <Link to="/">{t('Bosh sahifa', 'Главная')}</Link>
                    <span>/</span>
                    <span>{title}</span>
                </div>
                <p className="eyebrow">iCAN DETAIL COLLECTION</p>
                <h1 className="page-title">{title}</h1>
                <p className="page-intro">
                    {cat
                        ? local(cat.description)
                        : t('Professional parvarish uchun tanlangan avtokimyo, uskunalar va aksessuarlar.', 'Автохимия, оборудование и аксессуары, подобранные для профессионального ухода.')}
                </p>

                <Button variant="glass" className="mobile-only mb-5" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}>
                    <SlidersHorizontal />{t('Filtrlar', 'Фильтры')}
                </Button>

                <div className="catalog-layout">
                    <aside className={`filters ${showFilters ? 'open' : ''}`}>
                        <div className="filter-group">
                            <h3>{t('Kategoriyalar', 'Категории')}</h3>
                            <label className="filter-option">
                                <input type="radio" name="category" checked={!selectedCategory} onChange={() => setCategory('')} />
                                {t('Barcha mahsulotlar', 'Все товары')}
                            </label>
                            {categories.map(c => (
                                <label className="filter-option" key={c.slug}>
                                    <input type="radio" name="category" checked={selectedCategory === c.slug} onChange={() => setCategory(c.slug)} />
                                    {local(c.name)}
                                </label>
                            ))}
                        </div>

                        <div className="filter-group">
                            <h3>{t('Brendlar', 'Бренды')}</h3>
                            <label className="filter-option">
                                <input type="radio" name="brand" checked={!selectedBrand} onChange={() => setBrand('')} />
                                {t('Barcha brendlar', 'Все бренды')}
                            </label>
                            {brands.map(b => (
                                <label className="filter-option" key={b}>
                                    <input type="radio" name="brand" checked={selectedBrand === b} onChange={() => setBrand(b)} />
                                    {b}
                                </label>
                            ))}
                        </div>

                        <label className="filter-option">
                            <input type="checkbox" checked={onlyNew} onChange={e => setOnlyNew(e.target.checked)} />
                            {t('Faqat yangiliklar', 'Только новинки')}
                        </label>
                        <Button variant="glass" size="sm" className="mt-4" onClick={reset}>
                            <X />{t('Filtrlarni tozalash', 'Сбросить фильтры')}
                        </Button>
                    </aside>

                    <div>
                        <div className="catalog-toolbar">
                            <label className="search-field">
                                <Search size={17} />
                                <input
                                    aria-label={t('Mahsulot qidirish', 'Поиск товаров')}
                                    placeholder={t('Mahsulot, brend yoki kategoriya...', 'Товар, бренд или категория...')}
                                    value={query}
                                    maxLength={100}
                                    onChange={e => setQuery(e.target.value)}
                                />
                            </label>
                            <select className="sort-select" aria-label={t('Saralash', 'Сортировка')} value={sort} onChange={e => setSort(e.target.value)}>
                                <option value="popular">{t('Tavsiya etilgan', 'Рекомендуемые')}</option>
                                <option value="new">{t('Eng yangilari', 'Сначала новинки')}</option>
                                <option value="alphabet">{t('Nomi bo‘yicha: A–Z', 'По названию: А–Я')}</option>
                            </select>
                        </div>

                        <p className="result-count">{result.length} {t('ta mahsulot', 'товаров')}</p>
                        <div className="product-grid">
                            {result.map(p => <ProductCard key={p.id} product={p} />)}
                            {!result.length && (
                                <div className="empty-state">
                                    <PackageSearch size={40} />
                                    <h2 className="font-bold text-xl">{t('Mahsulot topilmadi', 'Товары не найдены')}</h2>
                                    <p className="text-muted-foreground text-sm mt-3">
                                        {t('Boshqa so‘z yoki filtr bilan qidirib ko‘ring.', 'Попробуйте изменить запрос или фильтры.')}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
