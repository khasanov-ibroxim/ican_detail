'use client';
import {useState} from 'react';
import {Link} from '@/components/link';
import {ArrowRight, ShieldCheck, Gem, Headphones, Truck, MapPin, Clock, Phone, Mail} from 'lucide-react';
import {contactInfo} from '@/lib/store/contact-info';
import {Button} from '@/components/ui/button';
import {useStore} from './store-context';

const studio = '/images/detail-studio.png';

export function InfoView({kind,inquiry}: { kind: 'about' | 'delivery' | 'faq' | 'contact' | 'privacy'; inquiry?:string }) {
    const {t} = useStore();
    const [contactSubmitting, setContactSubmitting] = useState(false);
    const [contactStatus, setContactStatus] = useState<'success' | 'error' | null>(null);
    const titles = {
        about: t('Har bir detal — biz uchun muhim.', 'Для нас важна каждая деталь.'),
        delivery: t('Yetkazib berish', 'Доставка'),
        faq: t('Savollar va javoblar', 'Вопросы и ответы'),
        contact: t('Biz bilan bog‘laning', 'Свяжитесь с нами'),
        privacy: t('Maxfiylik siyosati', 'Политика конфиденциальности')
    };
    const faqs = [{
        q: t('Mahsulotni qanday tanlash mumkin?', 'Как выбрать подходящий товар?'),
        a: t('Katalogdagi kategoriyalar va brend filtrlari orqali mahsulotlarni tanlang. Har bir mahsulot sahifasida uning tavsifi va asosiy xususiyatlari keltirilgan.', 'Выбирайте товары с помощью категорий и фильтров брендов. Описание и основные характеристики доступны на странице каждого товара.')
    }, {
        q: t('Mahsulotlar qaysi avtomobillarga mos?', 'Для каких автомобилей подходят товары?'),
        a: t('Moslik mahsulot turiga bog‘liq. Kimyoviy vositalarni ishlatishdan oldin ishlab chiqaruvchining ko‘rsatmalarini tekshiring; tuning detallari uchun aniq modelga moslikni tasdiqlash zarur.', 'Совместимость зависит от типа товара. Перед использованием автохимии проверьте инструкции производителя; для деталей тюнинга необходимо уточнить совместимость с конкретной моделью.')
    }, {
        q: t('Yetkazib berish shartlari qanday?', 'Каковы условия доставки?'),
        a: t('Yetkazib berish hududi, usuli va muddati do‘kon bilan alohida kelishiladi. Tasdiqlangan ma’lumotlar keyinroq ushbu sahifaga qo‘shiladi.', 'Регион, способ и срок доставки согласуются с магазином отдельно. Подтверждённая информация будет добавлена на эту страницу.')
    }, {
        q: t('Qaytarish va almashtirish mumkinmi?', 'Возможны возврат и обмен?'),
        a: t('Qaytarish va almashtirish shartlari mahsulot turi va holatiga bog‘liq. Do‘konning tasdiqlangan qoidalari e’lon qilingandan so‘ng shu yerda ko‘rsatiladi.', 'Условия возврата и обмена зависят от типа и состояния товара. Подтверждённые правила магазина будут опубликованы здесь.')
    }];
    return <main className="page-main page-enter">
        <div className="shell">
            <div className="breadcrumbs"><Link
                to="/">{t('Bosh sahifa', 'Главная')}</Link><span>/</span><span>{kind === 'about' ? t('Biz haqimizda', 'О нас') : titles[kind]}</span>
            </div>
            <p className="eyebrow">iCAN DETAIL</p><h1 className="page-title">{titles[kind]}</h1>{kind === 'about' && <>
            <p className="page-intro">{t('iCan Detail — avtomobiliga g‘amxo‘rlik qiladiganlar uchun. Yetakchi brendlar, professional vositalar va sifatli detailing aksessuarlari.', 'iCan Detail — для тех, кто заботится о своём автомобиле. Ведущие бренды, профессиональные средства и качественные аксессуары.')}</p>
            <img className="editorial-image" src={studio}
                 alt={t('Detailing ustaxonasida avtomobil parvarishi', 'Уход за автомобилем в детейлинг-студии')}
                 width={1536} height={1024}/>
            <div className="editorial-columns">
                <section><Gem className="mb-4"/><h2>{t('Bizning maqsadimiz', 'Наша цель')}</h2>
                    <p>{t('Professional detailingni hamma uchun yaqinroq qilish. Avtomobilning har bir yuzasi va har bir detali uchun mos mahsulotni bir joyda taqdim etish.', 'Сделать профессиональный детейлинг доступнее. Собрать в одном месте подходящие товары для каждой поверхности и детали автомобиля.')}</p>
                </section>
                <section><ShieldCheck className="mb-4"/><h2>{t('Sifatga e’tibor', 'Внимание к качеству')}</h2>
                    <p>{t('Biz uchun parvarish — shunchaki tozalik emas. Bu ehtiyotkorlik, to‘g‘ri vosita va avtomobilingizga bo‘lgan hurmat.', 'Для нас уход — не просто чистота. Это бережное отношение, правильные средства и уважение к вашему автомобилю.')}</p>
                </section>
            </div>
            <Button variant="hero" className="mt-8" asChild><Link
                to="/catalog">{t('Katalogni ko‘rish', 'Смотреть каталог')}<ArrowRight/></Link></Button></>}{kind === 'delivery' && <>
            <p className="page-intro">{t('Mahsulotlarni olishning siz uchun qulay usulini tanlang.', 'Выберите удобный для вас способ получения товаров.')}</p>
            <div className="editorial-columns my-10">
                <section><Truck className="mb-4"/><h2>{t('Yetkazib berish', 'Доставка')}</h2>
                    <p>{t('Manzilga yetkazib berish imkoniyati va hududlari do‘kon bilan kelishiladi. Aniq muddat va shartlar tasdiqlangandan keyin beriladi.', 'Возможность доставки по адресу и регионы согласуются с магазином. Точные сроки и условия сообщаются после подтверждения.')}</p>
                </section>
                <section><Headphones className="mb-4"/><h2>{t('Do‘kondan olib ketish', 'Самовывоз')}</h2>
                    <p>{t('Mahsulotni do‘kondan olib ketish imkoniyatini oldindan aniqlashtiring. Manzil va ish vaqti do‘kon tomonidan tasdiqlanadi.', 'Возможность самовывоза уточняйте заранее. Адрес и часы работы должны быть подтверждены магазином.')}</p>
                </section>
            </div>
            {faqs.slice(2, 3).map(f => <details className="faq-item" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p></details>)}</>}{kind === 'faq' && <><p
            className="page-intro">{t('Mahsulotlar, parvarish va do‘kon shartlari haqida.', 'О товарах, уходе и условиях магазина.')}</p>{faqs.map(f =>
            <details className="faq-item" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p></details>)}</>}{kind === 'contact' && <><p
            className="page-intro">{t('Mahsulot haqida savolingiz bormi? Biz sizga to‘g‘ri vositani tanlashda yordam berishga tayyormiz.', 'Есть вопрос о товаре? Мы готовы помочь выбрать подходящее средство.')}</p>
            {inquiry && <div className="inquiry-product mb-6"><strong>{t('So‘ralayotgan mahsulot:', 'Интересующий товар:')}</strong><p>{inquiry}</p></div>}
            <div className="contact-cards">
                <a className="contact-card" href={contactInfo.phoneHref}><Phone size={22}/><span><small>{t('Telefon', 'Телефон')}</small><strong>{contactInfo.phone}</strong></span></a>
                <a className="contact-card" href={contactInfo.emailHref}><Mail size={22}/><span><small>Email</small><strong>{contactInfo.email}</strong></span></a>
                <a className="contact-card" href={contactInfo.mapUrl} target="_blank" rel="noreferrer"><MapPin size={22}/><span><small>{t('Manzil', 'Адрес')}</small><strong>{t(contactInfo.address.uz, contactInfo.address.ru)}</strong></span></a>
                <div className="contact-card"><Clock size={22}/><span><small>{t('Ish vaqti', 'Часы работы')}</small><strong>{t(contactInfo.hours.uz, contactInfo.hours.ru)}</strong></span></div>
            </div>
            <section className="contact-form-section" aria-labelledby="contact-form-title">
                <div className="contact-form-heading">
                    <p className="eyebrow">{t('Qayta aloqa', 'Обратная связь')}</p>
                    <h2 id="contact-form-title">{t('Biz sizga qo‘ng‘iroq qilamiz', 'Мы вам перезвоним')}</h2>
                    <p>{t('Ma’lumotlaringizni qoldiring — murojaatingiz Telegram orqali yuboriladi.', 'Оставьте свои данные — обращение будет отправлено в Telegram.')}</p>
                </div>
                <form className="contact-form" onSubmit={async (event) => {
                    event.preventDefault();
                    if (contactSubmitting) return;
                    const formElement = event.currentTarget;
                    const data = new FormData(formElement);
                    const name = String(data.get('name') ?? '').trim();
                    const phone = String(data.get('phone') ?? '').trim();
                    const cleanName = name.replace(/\\s+/g, '');

                    if (/\\d/.test(name) || cleanName.length < 3) {
                        setContactStatus('error');
                        return;
                    }
                    const cleanPhone = phone.replace(/\\s+/g, '');
                    if (!/^\\+?\\d+$/.test(cleanPhone) || cleanPhone.replace(/\\+/g, '').length < 8) {
                        setContactStatus('error');
                        return;
                    }

                    setContactSubmitting(true);
                    setContactStatus(null);
                    const payload = {
                        name,
                        phone: cleanPhone,
                        company: String(data.get('enterprise') ?? '').trim(),
                        location: String(data.get('location') ?? '').trim(),
                        message: String(data.get('message') ?? '').trim(),
                        product: inquiry ?? ''
                    };
                    try {
                        const endpoint = process.env.NEXT_PUBLIC_CONTACT_API_URL;
                        if (!endpoint) throw new Error('Contact API URL is not configured');
                        const response = await fetch(endpoint, {
                            method: 'POST',
                            headers: {'Content-Type': 'application/json'},
                            body: JSON.stringify(payload)
                        });
                        if (!response.ok) throw new Error('Telegram delivery failed');
                        formElement.reset();
                        setContactStatus('success');
                    } catch {
                        setContactStatus('error');
                    } finally {
                        setContactSubmitting(false);
                    }
                }}>
                    <label>{t('Ismingiz', 'Ваше имя')}
                        <input name="name" type="text" autoComplete="name" placeholder={t('Ismingizni kiriting', 'Введите ваше имя')} required disabled={contactSubmitting} />
                    </label>
                    <label>{t('Telefon raqamingiz', 'Ваш номер телефона')}
                        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+998 __ ___ __ __" required disabled={contactSubmitting} />
                    </label>
                    <label>{t('Korxona / do‘kon', 'Предприятие / магазин')}
                        <input name="enterprise" type="text" autoComplete="organization" placeholder={t('Korxona yoki do‘kon nomi', 'Название предприятия или магазина')} required disabled={contactSubmitting} />
                    </label>
                    <label>{t('Joylashuv', 'Местоположение')}
                        <input name="location" type="text" autoComplete="street-address" placeholder={t('Shahar yoki manzil', 'Город или адрес')} required disabled={contactSubmitting} />
                    </label>
                    <label className="contact-form-message">{t('Xabar', 'Сообщение')}
                        <textarea name="message" rows={4} placeholder={t('Xabaringizni yozing', 'Напишите ваше сообщение')} disabled={contactSubmitting} />
                    </label>
                    <button className="contact-form-submit" type="submit" disabled={contactSubmitting}>
                        {contactSubmitting ? t('Yuborilmoqda...', 'Отправка...') : t('Yuborish', 'Отправить')}
                        {!contactSubmitting && <ArrowRight size={17}/>}
                    </button>
                    {contactStatus === 'success' && <p className="contact-form-status success" role="status">{t('Murojaatingiz Telegram orqali yuborildi.', 'Ваше обращение отправлено в Telegram.')}</p>}
                    {contactStatus === 'error' && <p className="contact-form-status error" role="alert">{t('Ma’lumotlarni tekshiring yoki keyinroq qayta urinib ko‘ring.', 'Проверьте данные или попробуйте отправить позже.')}</p>}
                    <p className="contact-form-hint">{t('Murojaatingiz Telegram guruhiga yuboriladi.', 'Ваше обращение будет отправлено в группу Telegram.')}</p>
                </form>
            </section>
            <p className="contact-caption">{t('Qo‘ng‘iroq qiling yoki email orqali murojaat yuboring. Manzilni xaritada ochish uchun manzil kartasini bosing.', 'Позвоните нам или напишите на email. Нажмите на карточку адреса, чтобы открыть его на карте.')}</p>
            <Button asChild variant="hero" className="mt-8"><Link
                to="/catalog">{t('Mahsulotlarni ko‘rish', 'Посмотреть товары')}<ArrowRight/></Link></Button></>}{kind === 'privacy' && <>
            <p className="page-intro">{t('Ushbu sayt mahsulotlar bilan tanishish uchun mo‘ljallangan.', 'Этот сайт предназначен для знакомства с товарами.')}</p>
            <div className="editorial-columns">
                <section><h2>{t('Shaxsiy ma’lumotlar', 'Персональные данные')}</h2>
                    <p>{t('Saytda ro‘yxatdan o‘tish, shaxsiy kabinet yoki ma’lumot yuborish shakllari mavjud emas. Sayt ilovasi foydalanuvchining shaxsiy ma’lumotlarini yig‘maydi va saqlamaydi.', 'На сайте нет регистрации, личного кабинета или форм отправки данных. Приложение сайта не собирает и не сохраняет персональные данные пользователей.')}</p>
                </section>
                <section><h2>{t('Til va qidirish', 'Язык и поиск')}</h2>
                    <p>{t('Til tanlovi qurilmangiz brauzerida saqlanadi. Qidiruv va filtrlar sahifa URL manzilida ko‘rinishi mumkin.', 'Выбор языка сохраняется в браузере. Поиск и фильтры могут отображаться в адресе страницы.')}</p>
                </section>
            </div>
        </>}</div>
    </main>;
}
