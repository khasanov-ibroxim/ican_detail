const microfiber = '/images/microfiber.webp';

const ceramic = '/images/ceramic.webp';

export type LocalText = { uz: string; ru: string };
export type Product = {
    id: string;
    name: LocalText;
    brand: string;
    category: string;
    image: string;
    images?: string[];
    features?: LocalText[];
    description: LocalText;
    size: string;
    featured: boolean;
    isNew: boolean
};
export const categories = [
    {
        slug: 'avtokimyo',
        name: {uz: 'Avtokimyo', ru: 'Автохимия'},
        description: {uz: 'Mukammal tozalik va himoya', ru: 'Безупречная чистота и защита'},
        image: '/images/ceramic.webp'
    },
    {
        slug: 'shotkalar',
        name: {uz: 'Shotkalar va aksessuarlar', ru: 'Щётки и аксессуары'},
        description: {uz: 'Har bir detalga e’tibor', ru: 'Внимание к каждой детали'},
        image: '/images/brushes.webp'
    },

    {
        slug: 'polirovka',
        name: {uz: 'Polirovka va aplikatorlar', ru: 'Полировка и аппликаторы'},
        description: {uz: 'Professional natija uchun', ru: 'Для профессионального результата'},
        image: '/images/polisher.webp'
    },
    {
        slug: 'mikrofibra',
        name: {uz: 'Mikrofibra va salfetkalar', ru: 'Микрофибра и салфетки'},
        description: {uz: 'Yumshoq va ehtiyotkor parvarish', ru: 'Мягкий и бережный уход'},
        image: microfiber
    },
    {
        slug: 'boshqa',
        name: {uz: 'Boshqa mahsulotlar', ru: 'Другие товары'},
        description: {uz: 'Detailing uchun qo‘shimcha vositalar', ru: 'Дополнения для детейлинга'},
        image: ceramic
    },
];
export const brands = ['SONAX', "Meguiar’s", 'MOTUL', '3M', 'LIQUI MOLY', 'BOSCH', 'Koch Chemie', 'RUPES', 'iCan Detail'];
export const brandSlug = (brand: string) => brand.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
export const products: Product[] = [

    {
        id: 'ican-avtokimyo-01',
        name: {uz: "UNION — Terini tozalagich", ru: "UNION — Очиститель кожи"},
        brand: 'UNION',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_1.png",
        images: ["/images/autoximiya/autoximiya_1.png"],
        description: {
            uz: "Teri yuzalarini chuqur va xavfsiz tozalash, kir va yog‘ izlarini ketkazish uchun vosita.",
            ru: "Средство для глубокого и безопасного очищения кожи, удаления грязи и жирных следов."
        },
        size: "500 ml",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-02',
        name: {uz: "VENUS — Kislotali shampun", ru: "VENUS — Кислотный шампунь"},
        brand: 'VENUS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_2.png",
        images: ["/images/autoximiya/autoximiya_2.png"],
        description: {
            uz: "Qo‘lda yuvish uchun kislotali shampun. Mineral qoldiqlarni kamaytirish va kuzovni tozalash uchun.",
            ru: "Кислотный шампунь для ручной мойки автомобиля и удаления минеральных отложений."
        },
        size: "500 ml",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-03',
        name: {uz: "SABRE — Salon tozalovchisi", ru: "SABRE — Очиститель салона"},
        brand: 'SABRE',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_3.png",
        images: ["/images/autoximiya/autoximiya_3.png"],
        description: {
            uz: "Salon, panel va plastik yuzalarni chuqur tozalash uchun vosita.",
            ru: "Средство для глубокой очистки салона, панелей и пластиковых поверхностей."
        },
        size: "500 ml",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-04',
        name: {uz: "NEBULA — Plastik himoyasi", ru: "NEBULA — Защита пластика"},
        brand: 'NEBULA',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_4.png",
        images: ["/images/autoximiya/autoximiya_4.png"],
        description: {
            uz: "Avtomobilning tashqi plastik qismlarini parvarishlash va himoyalash vositasi.",
            ru: "Средство для ухода и защиты наружных пластиковых деталей автомобиля."
        },
        size: "500 ml",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-05',
        name: {
            uz: "FIREBALL — Extreme Show Car Shampoo",
            ru: "FIREBALL — Extreme Show Car Shampoo"
        },
        brand: 'FIREBALL',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_5.png",
        images: ["/images/autoximiya/autoximiya_5.png"],
        description: {
            uz: "Avtomobil kuzovini yuvish uchun yuqori konsentratsiyali shampun. Kuchli va zich ko‘pik hosil qilib, avtomobil yuzasini samarali tozalaydi.",
            ru: "Высококонцентрированный шампунь для мойки кузова автомобиля. Образует обильную плотную пену и эффективно очищает поверхность."
        },
        size: "1 L",
        features: [
            {
                uz: "Kuchli va zich ko‘pik hosil qiladi",
                ru: "Образует обильную и плотную пену"
            },
            {
                uz: "Avtomobil bo‘yog‘ini xavfsiz tozalaydi",
                ru: "Безопасно очищает лакокрасочное покрытие"
            },
            {
                uz: "Himoya qatlamiga zarar yetkazmaydi",
                ru: "Не повреждает защитный слой"
            },
            {
                uz: "1:1000 gacha suyultirish nisbati",
                ru: "Пропорция разбавления до 1:1000"
            }
        ],
        featured: false,
        isNew: false
    },
    {
        id: 'ican-avtokimyo-06',
        name: {
            uz: "FIREBALL — FX88 Graphene himoya qoplamasi",
            ru: "FIREBALL — Защитное покрытие FX88 Graphene"
        },
        brand: 'FIREBALL',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_6.png",
        images: ["/images/autoximiya/autoximiya_6.png"],
        description: {
            uz: "Grafen texnologiyasi asosidagi avtomobil kuzovi uchun himoya qoplamasi. Yuzaga gidrofob xususiyat beradi, rangni boyitadi va tashqi ta’sirlardan himoya qilishga yordam beradi.",
            ru: "Защитное покрытие для кузова автомобиля на основе графеновой технологии. Придаёт поверхности гидрофобные свойства, усиливает насыщенность цвета и помогает защитить кузов от внешних воздействий."
        },
        size: "35 ml × 3 pcs",
        features: [
            {
                uz: "Grafen texnologiyasi asosida yuqori mustahkamlik",
                ru: "Повышенная прочность благодаря графеновой технологии"
            },
            {
                uz: "Gidrofob qoplama — suv va kirni itaradi",
                ru: "Гидрофобное покрытие — отталкивает воду и грязь"
            },
            {
                uz: "Avtomobil rangini boyitadi va yaltirash beradi",
                ru: "Усиливает насыщенность цвета и придаёт блеск"
            },
            {
                uz: "Uzoq muddatli himoya",
                ru: "Длительная защита"
            }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-07',
        name: {
            uz: "FIREBALL — HERA Keramik himoya qoplamasi",
            ru: "FIREBALL — HERA Керамическое защитное покрытие"
        },
        brand: 'FIREBALL',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_7.png",
        images: ["/images/autoximiya/autoximiya_7.png"],
        description: {
            uz: "Avtomobil kuzovi uchun yuqori sifatli keramik himoya qoplamasi. Yuzaga chuqur, oynadek yaltirash beradi, suv va kirni itaradi hamda tashqi ta’sirlardan himoya qiladi.",
            ru: "Высококачественное керамическое защитное покрытие для кузова автомобиля. Придаёт поверхности глубокий зеркальный блеск, отталкивает воду и грязь, защищает от внешних воздействий."
        },
        size: "35 ml",
        features: [
            {
                uz: "Keramik himoya qatlami hosil qiladi",
                ru: "Создаёт керамический защитный слой"
            },
            {
                uz: "Yuqori yaltirash va oynadek jilva",
                ru: "Высокий блеск и зеркальное сияние"
            },
            {
                uz: "Gidrofob effekt — suv va kirni itaradi",
                ru: "Гидрофобный эффект — отталкивает воду и грязь"
            },
            {
                uz: "UV nurlari va kimyoviy ta’sirlardan himoya qiladi",
                ru: "Защищает от ультрафиолета и химических воздействий"
            },
            {
                uz: "Qo‘llash oson va silliq yakuniy qoplama",
                ru: "Простое нанесение и гладкое финишное покрытие"
            }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-09',
        name: {
            uz: "iCan Detail — FILMON Plyonka o‘rnatish eritmasi",
            ru: "iCan Detail — FILMON Раствор для установки плёнки"
        },
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_9.png",
        images: [
            "/images/autoximiya/autoximiya_9.png",
            "/images/autoximiya/autoximiya_9_1.png"
        ],
        description: {
            uz: "Tonirovka va PPF plyonkalarini o‘rnatish uchun mo‘ljallangan ko‘p funksiyali tozalash eritmasi. Yuzalarni chang va kirdan tozalaydi, plyonkani o‘rnatish jarayonida yaxshi sirpanish va tekis joylashishni ta’minlaydi.",
            ru: "Многофункциональный очищающий раствор для установки тонировочных и PPF-плёнок. Очищает поверхности от пыли и загрязнений, обеспечивает хорошее скольжение и равномерное позиционирование плёнки."
        },
        size: "1 L",
        features: [
            {
                uz: "Yuzalarni samarali tozalaydi va tayyorlaydi",
                ru: "Эффективно очищает и подготавливает поверхности"
            },
            {
                uz: "Plyonka o‘rnatishda yaxshi sirpanishni ta’minlaydi",
                ru: "Обеспечивает хорошее скольжение при установке плёнки"
            },
            {
                uz: "Qoldiq qoldirmaydi",
                ru: "Не оставляет следов"
            },
            {
                uz: "Hidsiz bug‘lanadi",
                ru: "Испаряется без запаха"
            },
            {
                uz: "Tonirovka va PPF plyonkalari uchun mos",
                ru: "Подходит для тонировочных и PPF-плёнок"
            }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-10',
        name: {
            uz: "iCan Detail — PPF Wrap Adhesive Remover",
            ru: "iCan Detail — Средство для удаления клея с PPF-плёнки"
        },
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_10.png",
        images: ["/images/autoximiya/autoximiya_10.png"],
        description: {
            uz: "PPF va avtomobil plyonkalaridan yelim qoldiqlarini ketkazish uchun maxsus vosita. Chuqur ta’sir qiluvchi formulasi plyonka yuzasidagi yopishqoq qoldiqlarni tez va samarali tozalashga yordam beradi.",
            ru: "Специальное средство для удаления клеевых остатков с PPF и автомобильных плёнок. Благодаря глубоко проникающей формуле помогает быстро и эффективно очищать поверхность от остатков клея."
        },
        size: "500 ml",
        features: [
            {
                uz: "PPF va bron plyonkalariga mos",
                ru: "Подходит для PPF и защитных плёнок"
            },
            {
                uz: "Plyonka yuzasidan yelim qoldiqlarini ketkazadi",
                ru: "Удаляет остатки клея с поверхности плёнки"
            },
            {
                uz: "Neytral formula",
                ru: "Нейтральная формула"
            },
            {
                uz: "Bo‘yoq va lak qoplamasiga zarar yetkazmaslik uchun mo‘ljallangan",
                ru: "Разработано для бережного воздействия на лакокрасочное покрытие"
            },
            {
                uz: "Tez va samarali ta’sir",
                ru: "Быстрое и эффективное действие"
            }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-11',
        name: {uz: "Fiber Shampoo — Mikrofibra shampuni", ru: "Fiber Shampoo — Шампунь для микрофибры"},
        brand: 'iCan',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_11.png",
        images: ["/images/autoximiya/autoximiya_11.png"],
        description: {
            uz: "Mikrofibra matolarini tozalash uchun maxsus shampun. Kir, yog‘ va kimyoviy qoldiqlarni tolalarga zarar yetkazmasdan tozalaydi.",
            ru: "Специальный шампунь для очистки микрофибры. Удаляет грязь, жир и химические остатки, не повреждая волокна."
        },
        size: "470 ml",
        features: [
            {uz: "Mikrofibrani yumshoq tozalaydi", ru: "Бережно очищает микрофибру"},
            {uz: "Mato yumshoqligi va hajmini saqlaydi", ru: "Сохраняет мягкость и объём ткани"},
            {uz: "Tolalarni shikastlanishdan himoya qiladi", ru: "Защищает волокна от повреждений"},
            {uz: "pH-muvozanatli formula", ru: "Формула с нейтральным pH"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-12',
        name: {uz: "M440 Ultra Finishing Polish", ru: "M440 Ultra Finishing Polish"},
        brand: 'MACWAG',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_12.png",
        images: ["/images/autoximiya/autoximiya_12.png"],
        description: {
            uz: "Avtomobil kuzovini chuqur jilolash uchun polirovka pastasi. Yuzadagi chuqur tirnalishlarni kamaytirishga va silliq, yaltiroq qoplama hosil qilishga yordam beradi.",
            ru: "Полировальная паста для глубокой обработки кузова автомобиля. Помогает устранять глубокие царапины и создавать гладкую глянцевую поверхность."
        },
        size: "—",
        features: [
            {uz: "Chuqur tirnalishlarni bartaraf etishga yordam beradi", ru: "Помогает устранять глубокие царапины"},
            {uz: "Silliq va yaltiroq sirt hosil qiladi", ru: "Создаёт гладкую и блестящую поверхность"},
            {uz: "Bo‘yoq qatlamiga xavfsiz", ru: "Безопасна для лакокрасочного покрытия"},
            {uz: "Silikonsiz formula", ru: "Формула без силикона"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-13',
        name: {uz: "Nano Shampoo — Avtomobil shampuni", ru: "Nano Shampoo — Автомобильный шампунь"},
        brand: 'MACWAG',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_13.png",
        images: ["/images/autoximiya/autoximiya_13.png"],
        description: {
            uz: "Avtomobil kuzovini yuvish uchun mo‘ljallangan kuchli ko‘pik hosil qiluvchi shampun. Kir va yog‘ qoldiqlarini samarali tozalaydi.",
            ru: "Автомобильный шампунь с образованием обильной пены. Эффективно удаляет грязь и жировые загрязнения."
        },
        size: "—",
        features: [
            {uz: "Kuchli ko‘pik hosil qiladi", ru: "Образует обильную пену"},
            {uz: "Kir va yog‘larni oson yuvadi", ru: "Легко удаляет грязь и жир"},
            {uz: "Lak-bo‘yoq qoplamasi uchun xavfsiz", ru: "Безопасен для лакокрасочного покрытия"},
            {uz: "Qoldiq qoldirmaydi", ru: "Не оставляет следов"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-14',
        name: {uz: "METEOR — Salon tozalagichi", ru: "METEOR — Очиститель салона"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_14.png",
        images: ["/images/autoximiya/autoximiya_14.png"],
        description: {
            uz: "Avtomobil salonining ichki qismlarini tozalash uchun vosita. Mato, charm, plastmassa va vinil qoplamalardagi dog‘ hamda kirlarni ketkazishga yordam beradi.",
            ru: "Средство для очистки внутренних поверхностей автомобильного салона. Помогает удалять пятна и загрязнения с ткани, кожи, пластика и виниловых покрытий."
        },
        size: "500 ml",
        features: [
            {uz: "Salon ichki qismlarini samarali tozalaydi", ru: "Эффективно очищает поверхности салона"},
            {uz: "Dog‘, chang va kirlarni ketkazadi", ru: "Удаляет пятна, пыль и загрязнения"},
            {uz: "Yuzalarning dastlabki ko‘rinishini saqlashga yordam beradi", ru: "Помогает сохранять первоначальный вид поверхностей"},
            {uz: "Mato, charm, plastmassa va vinil uchun mos", ru: "Подходит для ткани, кожи, пластика и винила"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-15',
        name: {uz: "LEIA — Kvartsli sut", ru: "LEIA — Кварцевое молочко"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_15.png",
        images: ["/images/autoximiya/autoximiya_15.png"],
        description: {
            uz: "Charm yuzalarni parvarishlash uchun kvartsli sut. Terini oziqlantirish, yumshatish va elastikligini saqlashga yordam beradi.",
            ru: "Кварцевое молочко для ухода за кожей. Помогает питать, смягчать кожу и поддерживать её эластичность."
        },
        size: "500 ml",
        features: [
            {uz: "Terini oziqlantiradi va tiklaydi", ru: "Питает и восстанавливает кожу"},
            {uz: "Tabiiy himoya qatlami hosil qiladi", ru: "Создаёт естественный защитный слой"},
            {uz: "Terini yumshoq va elastik qiladi", ru: "Делает кожу мягкой и эластичной"},
            {uz: "Terining rangi va tuzilishini yangilaydi", ru: "Обновляет цвет и структуру кожи"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-16',
        name: {uz: "Solar Film Adhesive Remover", ru: "Solar Film Adhesive Remover"},
        brand: 'iCan Professional',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_16.png",
        images: ["/images/autoximiya/autoximiya_16.png"],
        description: {
            uz: "Avtomobil oynalaridagi quyoshdan himoya plyonkasi va uning yelim qoldiqlarini olib tashlash uchun maxsus vosita. Neytral formulaga ega.",
            ru: "Специальное средство для удаления солнцезащитной плёнки и остатков клея с автомобильных стёкол. Обладает нейтральной формулой."
        },
        size: "500 ml",
        features: [
            {uz: "Plyonka yelim qoldiqlarini ketkazadi", ru: "Удаляет остатки клея от плёнки"},
            {uz: "Neytral formula", ru: "Нейтральная формула"},
            {uz: "AQSH materiallari asosida ishlab chiqarilgan", ru: "Изготовлено с использованием материалов из США"},
            {uz: "Tez ta’sir qiluvchi formula", ru: "Быстродействующая формула"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-17',
        name: {uz: "ALIEN — Antisilikon", ru: "ALIEN — Антисиликон"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_17.png",
        images: ["/images/autoximiya/autoximiya_17.png"],
        description: {
            uz: "Avtomobil yuzalarini silikon va yog‘ qoldiqlaridan tozalash uchun antisilikon vosita. Plyonka va PPF yopishtirishdan oldin yuzani tayyorlashda qo‘llanadi.",
            ru: "Антисиликоновое средство для удаления силикона и жировых остатков с автомобильных поверхностей. Используется для подготовки поверхности перед нанесением плёнки и PPF."
        },
        size: "500 ml",
        features: [
            {uz: "Silikon va yog‘ qoldiqlarini tozalaydi", ru: "Удаляет остатки силикона и масла"},
            {uz: "Plyonka va PPF yopishtirishdan oldin yuzani tayyorlaydi", ru: "Подготавливает поверхность перед оклейкой плёнкой и PPF"},
            {uz: "Yaxshi yopishishni ta’minlashga yordam beradi", ru: "Помогает обеспечить хорошую адгезию"},
            {uz: "Tez bug‘lanadi va iz qoldirmaydi", ru: "Быстро испаряется и не оставляет следов"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-18',
        name: {uz: "ACID GLASS — Kislotali shisha tozalagich", ru: "ACID GLASS — Кислотный очиститель стекла"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_18.png",
        images: ["/images/autoximiya/autoximiya_18.png"],
        description: {
            uz: "Avtomobil oynalaridagi ohak, suv dog‘lari va mineral izlarni ketkazish uchun mo‘ljallangan kislotali tozalagich.",
            ru: "Кислотный очиститель для удаления известкового налёта, водных пятен и минеральных следов с автомобильных стёкол."
        },
        size: "500 ml",
        features: [
            {uz: "Ohak va mineral izlarni ketkazadi", ru: "Удаляет известковый налёт и минеральные следы"},
            {uz: "Qattiq ifloslanishlarni oson eritadi", ru: "Помогает растворять стойкие загрязнения"},
            {uz: "Shishaga zarar yetkazmaslik uchun ko‘rsatmaga amal qiling", ru: "Для безопасного применения на стекле следуйте инструкции"},
            {uz: "Rang va iz qoldirmaydi", ru: "Не оставляет цвета и следов"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-20',
        name: {uz: "BELKA — Qo‘l yuvish uchun avto shampun", ru: "BELKA — Автошампунь для ручной мойки"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_20.png",
        images: ["/images/autoximiya/autoximiya_20.png"],
        description: {
            uz: "Avtomobil kuzovini qo‘lda yuvish uchun mo‘ljallangan avto shampun. Ko‘p miqdorda ko‘pik hosil qilib, kirlarni samarali tozalaydi.",
            ru: "Автошампунь для ручной мойки кузова автомобиля. Образует обильную пену и эффективно очищает загрязнения."
        },
        size: "500 ml",
        features: [
            {uz: "Kuzovni samarali tozalaydi", ru: "Эффективно очищает кузов"},
            {uz: "Lak qoplamasi uchun xavfsiz", ru: "Безопасен для лакокрасочного покрытия"},
            {uz: "Yuqori miqdorda ko‘pik hosil qiladi", ru: "Образует большое количество пены"},
            {uz: "Qo‘l yuvish uchun mos", ru: "Подходит для ручной мойки"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-31',
        name: { uz: 'CARPRO C.Quartz Lite — Keramik qoplama', ru: 'CARPRO C.Quartz Lite — Керамическое покрытие' },
        brand: 'CARPRO',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_31.png',
        images: ['/images/autoximiya/autoximiya_31.png'],
        description: {
            uz: 'Avtomobil kuzovi uchun keramik himoya qoplamasi. Kuchli gidrofob xususiyatga ega va 6 oydan ortiq himoya muddatini ta’minlaydi.',
            ru: 'Керамическое защитное покрытие для кузова автомобиля. Обладает выраженным гидрофобным эффектом и обеспечивает защиту более 6 месяцев.'
        },
        size: '—',
        features: [
            { uz: 'Kuchli gidrofob xususiyat', ru: 'Выраженный гидрофобный эффект' },
            { uz: '6 oydan ortiq himoya', ru: 'Защита более 6 месяцев' },
            { uz: 'Mat va satin bo‘yoq yuzalariga mos', ru: 'Подходит для матовых и сатиновых лакокрасочных покрытий' }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-32',
        name: { uz: 'MACWAG M210 — Kuchli polirovka pastasi', ru: 'MACWAG M210 — Абразивная полировальная паста' },
        brand: 'MACWAG',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_32.png',
        images: ['/images/autoximiya/autoximiya_32.png'],
        description: {
            uz: 'Kuzovdagi chuqur tirnalishlar va nuqsonlarni bartaraf etish uchun professional polirovka pastasi.',
            ru: 'Профессиональная полировальная паста для удаления глубоких царапин и дефектов лакокрасочного покрытия.'
        },
        size: '—',
        features: [
            { uz: 'Chuqur tirnalishlarni bartaraf etadi', ru: 'Удаляет глубокие царапины' },
            { uz: 'Kuchli kesish quvvati', ru: 'Высокая режущая способность' },
            { uz: 'Bo‘yoq qatlamiga mos', ru: 'Подходит для лакокрасочного покрытия' },
            { uz: 'Kesish darajasi: 8.5 / Yaltiroqlik: 7.0', ru: 'Абразивность: 8.5 / Блеск: 7.0' }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-21',
        name: { uz: 'SPACE COSMETICS APOLLO — Teri oziqlantiruvchi essensiya', ru: 'SPACE COSMETICS APOLLO — Питательная эссенция для кожи' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_21.png',
        images: ['/images/autoximiya/autoximiya_21.png'],
        description: {
            uz: 'Avtomobil salonidagi charm yuzalarni oziqlantirish, yumshatish va tashqi ta’sirlardan himoyalash uchun vosita.',
            ru: 'Средство для питания, смягчения и защиты кожаных поверхностей автомобильного салона.'
        },
        size: '500 ml',
        features: [
            { uz: 'Terini chuqur oziqlantiradi', ru: 'Глубоко питает кожу' },
            { uz: 'Elastiklik va yumshoqlik beradi', ru: 'Придаёт эластичность и мягкость' },
            { uz: 'Tashqi ta’sirlardan himoya qiladi', ru: 'Защищает от внешних воздействий' },
            { uz: 'Quruqlik va yorilishni oldini oladi', ru: 'Предотвращает сухость и растрескивание' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-22',
        name: { uz: 'SPACE COSMETICS HYDRA — Keramik shampun', ru: 'SPACE COSMETICS HYDRA — Керамический шампунь' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_22.png',
        images: ['/images/autoximiya/autoximiya_22.png'],
        description: {
            uz: 'Avtomobil kuzovini chuqur tozalash va keramik himoya qatlamini mustahkamlash uchun ko‘pikli shampun.',
            ru: 'Пенный шампунь для глубокой очистки кузова автомобиля и укрепления керамического защитного слоя.'
        },
        size: '500 ml',
        features: [
            { uz: 'Kuzovni chuqur tozalaydi', ru: 'Глубоко очищает кузов' },
            { uz: 'Keramik himoya qatlamini mustahkamlaydi', ru: 'Укрепляет керамический защитный слой' },
            { uz: 'Bo‘yoqni xavfsiz toza saqlaydi', ru: 'Бережно очищает лакокрасочное покрытие' },
            { uz: 'Ko‘pikli formula', ru: 'Пенная формула' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-23',
        name: { uz: 'SPACE COSMETICS ACID GLASS — Kislotali shisha tozalagich', ru: 'SPACE COSMETICS ACID GLASS — Кислотный очиститель стекла' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_23.png',
        images: ['/images/autoximiya/autoximiya_23.png'],
        description: {
            uz: 'Avtomobil oynalaridagi ohak, suv dog‘lari va mineral qoldiqlarni ketkazish uchun maxsus tozalagich.',
            ru: 'Специальное средство для удаления известкового налёта, водных пятен и минеральных отложений со стёкол автомобиля.'
        },
        size: '500 ml',
        features: [
            { uz: 'Ohak va mineral izlarni ketkazadi', ru: 'Удаляет известковый налёт и минеральные следы' },
            { uz: 'Qattiq ifloslanishlarni eritadi', ru: 'Растворяет стойкие загрязнения' },
            { uz: 'Shishaga zarar yetkazmaydi', ru: 'Не повреждает стекло' },
            { uz: 'Rang va iz qoldirmaydi', ru: 'Не оставляет цвета и следов' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-24',
        name: { uz: 'SPACE COSMETICS SATIN MATTER — Shinalar uchun qoraytiruvchi', ru: 'SPACE COSMETICS SATIN MATTER — Чернение шин' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_24.png',
        images: ['/images/autoximiya/autoximiya_24.png'],
        description: {
            uz: 'Shinalarga chuqur qora rang va satin effekt beruvchi, ularni parvarishlash va himoyalash vositasi.',
            ru: 'Средство для ухода и защиты шин, придающее глубокий чёрный цвет и сатиновый эффект.'
        },
        size: '500 ml',
        features: [
            { uz: 'Chuqur qora rang va satin effekt', ru: 'Глубокий чёрный цвет и сатиновый эффект' },
            { uz: 'Uzoq muddatli himoya qatlami', ru: 'Долговременный защитный слой' },
            { uz: 'Sirtni yangilaydi va parvarishlaydi', ru: 'Обновляет поверхность и ухаживает за ней' },
            { uz: 'Yorilish va qurishni oldini oladi', ru: 'Предотвращает пересыхание и растрескивание' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-25',
        name: { uz: 'SPACE COSMETICS ORION — PPF o‘rnatish geli', ru: 'SPACE COSMETICS ORION — Гель для установки PPF' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_25.png',
        images: ['/images/autoximiya/autoximiya_25.png'],
        description: {
            uz: 'PPF himoya plyonkasini avtomobil yuzasiga aniq va sifatli o‘rnatishni osonlashtiruvchi gel.',
            ru: 'Гель, облегчающий точную и качественную установку защитной PPF-плёнки на поверхность автомобиля.'
        },
        size: '500 ml',
        features: [
            { uz: 'PPF o‘rnatishni osonlashtiradi', ru: 'Облегчает установку PPF' },
            { uz: 'Sirpanishni yaxshilaydi', ru: 'Улучшает скольжение' },
            { uz: 'Yuzani toza saqlaydi', ru: 'Сохраняет поверхность чистой' },
            { uz: 'Iz va dog‘ qoldirmaydi', ru: 'Не оставляет следов и пятен' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-26',
        name: { uz: 'SPACE COSMETICS EMISSION — Salon konservanti', ru: 'SPACE COSMETICS EMISSION — Консервант салона' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_26.png',
        images: ['/images/autoximiya/autoximiya_26.png'],
        description: {
            uz: 'Avtomobil salonidagi plastik, rezina va vinil qismlarni parvarishlash, yangilash va himoyalash vositasi.',
            ru: 'Средство для ухода, обновления и защиты пластиковых, резиновых и виниловых элементов салона автомобиля.'
        },
        size: '500 ml',
        features: [
            { uz: 'Salon va ichki sirtlarni himoya qiladi', ru: 'Защищает салон и внутренние поверхности' },
            { uz: 'Elastiklikni saqlaydi', ru: 'Сохраняет эластичность' },
            { uz: 'Sirt rangini chuqurlashtiradi', ru: 'Углубляет цвет поверхности' },
            { uz: 'Chang va ifloslanishdan himoya qiladi', ru: 'Защищает от пыли и загрязнений' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-27',
        name: { uz: 'SPACE COSMETICS MERZISE — Kam ko‘piklanadigan kimyoviy tozalagich', ru: 'SPACE COSMETICS MERZISE — Низкопенное средство для химчистки' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_27.png',
        images: ['/images/autoximiya/autoximiya_27.png'],
        description: {
            uz: 'Avtomobil salonidagi mato va alkantara yuzalarni chuqur tozalash uchun kam ko‘piklanadigan vosita.',
            ru: 'Низкопенное средство для глубокой химчистки тканевых поверхностей и алькантары в салоне автомобиля.'
        },
        size: '500 ml',
        features: [
            { uz: 'Salon yuzalarini chuqur tozalaydi', ru: 'Глубоко очищает поверхности салона' },
            { uz: 'Mato va alkantara uchun mos', ru: 'Подходит для ткани и алькантары' },
            { uz: 'Kir va dog‘larni ketkazadi', ru: 'Удаляет грязь и пятна' },
            { uz: 'Kam ko‘piklanadi va tez yuviladi', ru: 'Образует мало пены и быстро смывается' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-30',
        name: { uz: 'SPACE COSMETICS ANTI GRAVITY — Yelim va ifloslik tozalagich', ru: 'SPACE COSMETICS ANTI GRAVITY — Очиститель клея и загрязнений' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_30.png',
        images: ['/images/autoximiya/autoximiya_30.png'],
        description: {
            uz: 'Avtomobil yuzalaridagi yelim, skotch, stiker, plyonka, bo‘yoq va siyoh izlarini tozalash uchun vosita.',
            ru: 'Средство для удаления клея, скотча, следов наклеек, плёнки, краски и чернил с автомобильных поверхностей.'
        },
        size: '400 ml',
        features: [
            { uz: 'Yelim qoldiqlarini tez tozalaydi', ru: 'Быстро удаляет остатки клея' },
            { uz: 'Skotch, stiker va plyonka izlarini ketkazadi', ru: 'Удаляет следы скотча, наклеек и плёнки' },
            { uz: 'Bo‘yoq va kuzovga zarar yetkazmaydi', ru: 'Не повреждает краску и кузов' },
            { uz: 'Qoldiqsiz toza yuza', ru: 'Чистая поверхность без остатков' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-35',
        name: {uz: "APOPHIS", ru: "APOPHIS"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_35.png",
        images: ["/images/autoximiya/autoximiya_35.png"],
        description: {
            uz: "Bitum, smola va yo‘l dog‘larini avtomobil yuzasidan samarali ketkazuvchi vosita.",
            ru: "Средство для эффективного удаления битума, смолы и дорожных загрязнений с поверхности автомобиля."
        },
        size: "500 ml",
        features: [
            {uz: "Bitum, smola va yo‘l dog‘larini tozalaydi", ru: "Удаляет битум, смолу и дорожные загрязнения"},
            {uz: "Bo‘yoq va lak qatlamiga ehtiyotkor ta’sir qiladi", ru: "Бережно воздействует на лакокрасочное покрытие"},
            {uz: "Kuzovning asl ko‘rinishini saqlashga yordam beradi", ru: "Помогает сохранить первоначальный вид кузова"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-37',
        name: {uz: "NASIOL ZR53 PRO", ru: "NASIOL ZR53 PRO"},
        brand: 'NASIOL',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_37.png",
        images: ["/images/autoximiya/autoximiya_37.png"],
        description: {
            uz: "Avtomobil kuzovi uchun nano-keramik himoya qoplamasi. 10H qattiqlik, kimyoviy va ultrabinafsha nurlariga chidamlilik hamda kristall yaltiroqlik xususiyatlariga ega.",
            ru: "Нанокерамическое защитное покрытие для кузова автомобиля. Обладает твёрдостью 10H, устойчивостью к химическим веществам и ультрафиолету, придаёт поверхности кристальный блеск."
        },
        size: "—",
        features: [
            {uz: "10H qattiqlik darajasi", ru: "Твёрдость 10H"},
            {uz: "Yuqori kimyoviy va UV chidamlilik", ru: "Высокая химическая и UV-стойкость"},
            {uz: "Kristall yaltiroqlik effekti", ru: "Эффект кристального блеска"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-38',
        name: {uz: "UMBRA", ru: "UMBRA"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_38.png",
        images: ["/images/autoximiya/autoximiya_38.png"],
        description: {
            uz: "Salon, plastik, rezina va bo‘yalgan yuzalar uchun universal tozalagich. Kir va yog‘ izlarini samarali tozalaydi.",
            ru: "Универсальный очиститель для салона, пластика, резины и окрашенных поверхностей. Эффективно удаляет грязь и жирные следы."
        },
        size: "500 ml",
        features: [
            {uz: "Ko‘p maqsadli tozalash vositasi", ru: "Многоцелевое чистящее средство"},
            {uz: "Salon, plastik va rezina yuzalar uchun", ru: "Для салона, пластиковых и резиновых поверхностей"},
            {uz: "Yuzalarda iz qoldirmasdan tozalaydi", ru: "Очищает поверхности без следов"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-39',
        name: {uz: "ZOLTAN", ru: "ZOLTAN"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_39.png",
        images: ["/images/autoximiya/autoximiya_39.png"],
        description: {
            uz: "Bitum, smola va yo‘l kirlarini ketkazuvchi maxsus tozalagich. Kuzov, disk va plastik elementlar uchun mo‘ljallangan.",
            ru: "Специальный очиститель для удаления битума, смолы и дорожных загрязнений. Предназначен для кузова, дисков и пластиковых элементов."
        },
        size: "500 ml",
        features: [
            {uz: "Bitum va smola dog‘larini ketkazadi", ru: "Удаляет пятна битума и смолы"},
            {uz: "Bo‘yoq va PPF yuzalariga mos", ru: "Подходит для лакокрасочного покрытия и PPF"},
            {uz: "Kuzov, disk va plastik elementlar uchun", ru: "Для кузова, дисков и пластиковых элементов"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-40',
        name: {uz: "CHALLENGER", ru: "CHALLENGER"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_40.png",
        images: ["/images/autoximiya/autoximiya_40.png"],
        description: {
            uz: "Avtomobil saloni, mato, tekstil va plastik yuzalardagi dog‘larni ketkazuvchi tozalagich. Matoni yangilab, yumshatishga yordam beradi.",
            ru: "Очиститель пятен для автомобильного салона, ткани, текстиля и пластиковых поверхностей. Помогает освежить и смягчить материал."
        },
        size: "400 ml",
        features: [
            {uz: "Salon, mato va teri yuzalarini tozalaydi", ru: "Очищает салон, ткань и кожаные поверхности"},
            {uz: "Matoni yangilaydi va yumshatadi", ru: "Освежает и смягчает ткань"},
            {uz: "Yoqimsiz hidlarni bartaraf etishga yordam beradi", ru: "Помогает устранять неприятные запахи"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-42',
        name: {uz: "ADHESIVE REMOVER", ru: "ADHESIVE REMOVER"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_42.png",
        images: ["/images/autoximiya/autoximiya_42.png"],
        description: {
            uz: "Yelim va yopishtiruvchi moddalar qoldiqlarini ketkazuvchi maxsus vosita. Bo‘yoq va PPF yuzalaridagi yelim izlarini tozalash uchun mo‘ljallangan.",
            ru: "Специальное средство для удаления остатков клея и клеевых составов. Предназначено для очистки следов клея с лакокрасочных поверхностей и PPF."
        },
        size: "500 ml",
        features: [
            {uz: "Yelim va yopishtiruvchi qoldiqlarni ketkazadi", ru: "Удаляет остатки клея и клеевых составов"},
            {uz: "Bo‘yoq va PPF yuzalari uchun", ru: "Для лакокрасочных поверхностей и PPF"},
            {uz: "Tez va samarali ta’sir", ru: "Быстрое и эффективное действие"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-43',
        name: {uz: "SPECTRUM", ru: "SPECTRUM"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_43.png",
        images: [
            "/images/autoximiya/autoximiya_43.png",
            "/images/autoximiya/autoximiya_33.png"
        ],
        description: {
            uz: "Konditsioner effektiga ega kimyoviy tozalagich. Salon matolari, velur va plastik yuzalarni chuqur tozalaydi, yangilaydi va matoga yumshoqlik beradi.",
            ru: "Химический очиститель с эффектом кондиционера. Глубоко очищает ткани салона, велюр и пластиковые поверхности, освежает их и придаёт ткани мягкость."
        },
        size: "500 ml",
        features: [
            {uz: "Salon matolari, velur va plastik uchun", ru: "Для тканей салона, велюра и пластика"},
            {uz: "Chuqur tozalaydi va yangilaydi", ru: "Глубоко очищает и освежает"},
            {uz: "Matoga yumshoqlik va toza hid beradi", ru: "Придаёт ткани мягкость и свежий аромат"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-44',
        name: {uz: "TANOS", ru: "TANOS"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_44.png",
        images: ["/images/autoximiya/autoximiya_44.png"],
        description: {
            uz: "Avtomobil yuzalarida suvdan qolgan mineral dog‘lar va ohak izlarini ketkazuvchi maxsus vosita.",
            ru: "Специальное средство для удаления минеральных пятен и следов водного камня с автомобильных поверхностей."
        },
        size: "500 ml",
        features: [
            {uz: "Suv dog‘lari va ohak izlarini ketkazadi", ru: "Удаляет водные пятна и следы водного камня"},
            {uz: "Sirtni toza va tiniq qiladi", ru: "Делает поверхность чистой и прозрачной"},
            {uz: "Bo‘yoq, shisha va plastik yuzalar uchun", ru: "Для лакокрасочных, стеклянных и пластиковых поверхностей"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-45',
        name: {uz: "APS", ru: "APS"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_45.png",
        images: ["/images/autoximiya/autoximiya_45.png"],
        description: {
            uz: "Avtomobilni kontaktsiz yuvish uchun universal shampun. Barqaror ko‘pik hosil qilib, turli ifloslanishlarni samarali ketkazadi.",
            ru: "Универсальный шампунь для бесконтактной мойки автомобиля. Образует устойчивую пену и эффективно удаляет различные загрязнения."
        },
        size: "500 ml",
        features: [
            {uz: "Kuchli tozalash xususiyati", ru: "Высокая очищающая способность"},
            {uz: "Lak qoplamasini ehtiyotkorlik bilan tozalaydi", ru: "Бережно очищает лакокрасочное покрытие"},
            {uz: "Barqaror ko‘pik hosil qiladi", ru: "Образует устойчивую пену"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-46',
        name: {uz: "Avtokimyo #46", ru: "Автохимия №46"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_46.png",
        images: ["/images/autoximiya/autoximiya_46.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-48',
        name: {uz: "Avtokimyo #48", ru: "Автохимия №48"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_48.png",
        images: ["/images/autoximiya/autoximiya_48.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-49',
        name: {uz: "Avtokimyo #49", ru: "Автохимия №49"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_49.png",
        images: ["/images/autoximiya/autoximiya_49.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-53',
        name: {uz: "Avtokimyo #53", ru: "Автохимия №53"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_53.png",
        images: ["/images/autoximiya/autoximiya_53.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-54',
        name: {uz: "Avtokimyo #54", ru: "Автохимия №54"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_54.png",
        images: ["/images/autoximiya/autoximiya_54.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-55',
        name: {uz: "Avtokimyo #55", ru: "Автохимия №55"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_55.png",
        images: ["/images/autoximiya/autoximiya_55.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-56',
        name: {uz: "Avtokimyo #56", ru: "Автохимия №56"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_56.png",
        images: ["/images/autoximiya/autoximiya_56.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-57',
        name: {uz: "Avtokimyo #57", ru: "Автохимия №57"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_57.png",
        images: ["/images/autoximiya/autoximiya_57.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-59',
        name: {uz: "Avtokimyo #59", ru: "Автохимия №59"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_59.png",
        images: ["/images/autoximiya/autoximiya_59.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-60',
        name: {uz: "Avtokimyo #60", ru: "Автохимия №60"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_60.png",
        images: ["/images/autoximiya/autoximiya_60.png", "/images/autoximiya/autoximiya_60_1.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-62',
        name: {uz: "Avtokimyo #62", ru: "Автохимия №62"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_62.png",
        images: ["/images/autoximiya/autoximiya_62.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-65',
        name: {uz: "Avtokimyo #65", ru: "Автохимия №65"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_65.png",
        images: ["/images/autoximiya/autoximiya_65.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-67',
        name: {uz: "Avtokimyo #67", ru: "Автохимия №67"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_67.png",
        images: ["/images/autoximiya/autoximiya_67.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-68',
        name: {uz: "Avtokimyo #68", ru: "Автохимия №68"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_68.png",
        images: ["/images/autoximiya/autoximiya_68.png", "/images/autoximiya/autoximiya_68_1.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-69',
        name: {uz: "Avtokimyo #69", ru: "Автохимия №69"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_69.png",
        images: ["/images/autoximiya/autoximiya_69.png"],
        description: {
            uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil yuzalarini parvarishlash uchun",
            ru: "Для ухода за поверхностями автомобиля"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-01',
        name: {uz: "Applicator Gubka", ru: "Applicator Gubka"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_1.png",
        images: ["/images/polirovka/polirovka_1.png"],
        description: {
            uz: "Plenka va kuzov yuzalariga vaks, sealant va keramika surtish uchun yumshoq aplikator gubka.",
            ru: "Мягкий аппликатор для нанесения воска, силанта и керамики на плёнку и кузов."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-polirovka-03',
        name: {uz: "Polirovka #03", ru: "Полировка №03"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_3.png",
        images: ["/images/polirovka/polirovka_3.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-04',
        name: {uz: "Polirovka #04", ru: "Полировка №04"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_4.png",
        images: ["/images/polirovka/polirovka_4.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-05',
        name: {uz: "Polirovka #05", ru: "Полировка №05"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_5.png",
        images: ["/images/polirovka/polirovka_5.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-06',
        name: {uz: "Polirovka #06", ru: "Полировка №06"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_6.png",
        images: ["/images/polirovka/polirovka_6.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-07',
        name: {uz: "Polirovka #07", ru: "Полировка №07"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_7.jpg",
        images: ["/images/polirovka/polirovka_7.jpg"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-08',
        name: {uz: "Polirovka #08", ru: "Полировка №08"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_8.png",
        images: ["/images/polirovka/polirovka_8.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-09',
        name: {uz: "Polirovka #09", ru: "Полировка №09"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_9.png",
        images: ["/images/polirovka/polirovka_9.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-10',
        name: {uz: "Polirovka #10", ru: "Полировка №10"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_10.png",
        images: ["/images/polirovka/polirovka_10.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-11',
        name: {uz: "Polirovka #11", ru: "Полировка №11"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_11.png",
        images: ["/images/polirovka/polirovka_11.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-13',
        name: {uz: "Polirovka #13", ru: "Полировка №13"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_13.png",
        images: ["/images/polirovka/polirovka_13.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-14',
        name: {uz: "Polirovka #14", ru: "Полировка №14"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_14.png",
        images: ["/images/polirovka/polirovka_14.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-15',
        name: {uz: "Polirovka #15", ru: "Полировка №15"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_15.png",
        images: ["/images/polirovka/polirovka_15.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-16',
        name: {uz: "Polirovka #16", ru: "Полировка №16"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_16.png",
        images: ["/images/polirovka/polirovka_16.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-17',
        name: {uz: "Polirovka #17", ru: "Полировка №17"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_17.png",
        images: ["/images/polirovka/polirovka_17.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-18',
        name: {uz: "Polirovka #18", ru: "Полировка №18"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_18.png",
        images: ["/images/polirovka/polirovka_18.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-19',
        name: {uz: "Polirovka #19", ru: "Полировка №19"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_19.png",
        images: ["/images/polirovka/polirovka_19.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-20',
        name: {uz: "Polirovka #20", ru: "Полировка №20"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_20.png",
        images: ["/images/polirovka/polirovka_20.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-21',
        name: {uz: "Polirovka #21", ru: "Полировка №21"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_21.png",
        images: ["/images/polirovka/polirovka_21.png", "/images/polirovka/polirovka_21_1.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-22',
        name: {uz: "Polirovka #22", ru: "Полировка №22"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_22.png",
        images: ["/images/polirovka/polirovka_22.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-23',
        name: {uz: "Polirovka #23", ru: "Полировка №23"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_23.png",
        images: ["/images/polirovka/polirovka_23.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-24',
        name: {uz: "Polirovka #24", ru: "Полировка №24"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_24.png",
        images: ["/images/polirovka/polirovka_24.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-26',
        name: {uz: "Polirovka #26", ru: "Полировка №26"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_26.png",
        images: ["/images/polirovka/polirovka_26.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-27',
        name: {uz: "Polirovka #27", ru: "Полировка №27"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_27.png",
        images: ["/images/polirovka/polirovka_27.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-28',
        name: {uz: "Polirovka #28", ru: "Полировка №28"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_28.png",
        images: ["/images/polirovka/polirovka_28.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-29',
        name: {uz: "Polirovka #29", ru: "Полировка №29"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_29.png",
        images: ["/images/polirovka/polirovka_29.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-30',
        name: {uz: "Polirovka #30", ru: "Полировка №30"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_30.png",
        images: ["/images/polirovka/polirovka_30.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-31',
        name: {uz: "Polirovka #31", ru: "Полировка №31"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_31.png",
        images: ["/images/polirovka/polirovka_31.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-32',
        name: {uz: "Polirovka #32", ru: "Полировка №32"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_32.png",
        images: ["/images/polirovka/polirovka_32.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-33',
        name: {uz: "Polirovka #33", ru: "Полировка №33"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_33.png",
        images: ["/images/polirovka/polirovka_33.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-34',
        name: {uz: "Polirovka #34", ru: "Полировка №34"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_34.png",
        images: ["/images/polirovka/polirovka_34.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-35',
        name: {uz: "Polirovka #35", ru: "Полировка №35"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_35.png",
        images: ["/images/polirovka/polirovka_35.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-36',
        name: {uz: "Polirovka #36", ru: "Полировка №36"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_36.png",
        images: ["/images/polirovka/polirovka_36.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-37',
        name: {uz: "Polirovka #37", ru: "Полировка №37"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_37.png",
        images: ["/images/polirovka/polirovka_37.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-38',
        name: {uz: "Polirovka #38", ru: "Полировка №38"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_38.png",
        images: ["/images/polirovka/polirovka_38.png", "/images/polirovka/polirovka_38_1.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-39',
        name: {uz: "Polirovka #39", ru: "Полировка №39"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_39.png",
        images: ["/images/polirovka/polirovka_39.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-40',
        name: {uz: "Polirovka #40", ru: "Полировка №40"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_40.png",
        images: ["/images/polirovka/polirovka_40.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-41',
        name: {uz: "Polirovka #41", ru: "Полировка №41"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_41.png",
        images: ["/images/polirovka/polirovka_41.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-42',
        name: {uz: "Polirovka #42", ru: "Полировка №42"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_42.png",
        images: ["/images/polirovka/polirovka_42.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-43',
        name: {uz: "Polirovka #43", ru: "Полировка №43"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_43.png",
        images: ["/images/polirovka/polirovka_43.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-44',
        name: {uz: "Polirovka #44", ru: "Полировка №44"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_44.png",
        images: ["/images/polirovka/polirovka_44.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-45',
        name: {uz: "Polirovka #45", ru: "Полировка №45"},
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_45.png",
        images: ["/images/polirovka/polirovka_45.png"],
        description: {
            uz: "Polirovka va detailing turkumidagi mahsulot. Aniq xususiyatlar mahsulot yorlig‘i va ishlab chiqaruvchi ko‘rsatmasiga bog‘liq.",
            ru: "Товар из категории полировки и детейлинга. Точные характеристики зависят от маркировки и инструкции производителя."
        },
        size: "—",
        features: [{
            uz: "Detailing va kuzov parvarishi uchun",
            ru: "Для детейлинга и ухода за кузовом"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-01',
        name: {uz: "Avtomobil Aromatizatori", ru: "Avtomobil Aromatizatori"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_1.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_1.png"],
        description: {
            uz: "Avtomobil saloni uchun zamonaviy va uzoq muddatli xushbo‘y hid tarqatuvchi.",
            ru: "Современный автомобильный ароматизатор с длительным распространением аромата."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-shotkalar-02',
        name: {uz: "Shotkalar va aksessuarlar #02", ru: "Щётки и аксессуары №02"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_2.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_2.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-03',
        name: {uz: "Shotkalar va aksessuarlar #03", ru: "Щётки и аксессуары №03"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_3.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_3.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-04',
        name: {uz: "Shotkalar va aksessuarlar #04", ru: "Щётки и аксессуары №04"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_4.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_4.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-05',
        name: {uz: "Shotkalar va aksessuarlar #05", ru: "Щётки и аксессуары №05"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_5.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_5.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-06',
        name: {uz: "Shotkalar va aksessuarlar #06", ru: "Щётки и аксессуары №06"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_6.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_6.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-07',
        name: {uz: "Shotkalar va aksessuarlar #07", ru: "Щётки и аксессуары №07"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_7.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_7.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-08',
        name: {uz: "Shotkalar va aksessuarlar #08", ru: "Щётки и аксессуары №08"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_8.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_8.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-09',
        name: {uz: "Shotkalar va aksessuarlar #09", ru: "Щётки и аксессуары №09"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_9.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_9.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-10',
        name: {uz: "Shotkalar va aksessuarlar #10", ru: "Щётки и аксессуары №10"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_10.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_10.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-11',
        name: {uz: "Shotkalar va aksessuarlar #11", ru: "Щётки и аксессуары №11"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_11.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_11.png", "/images/shotka_aksesuarlar/aksesuar_11_1.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-12',
        name: {uz: "Shotkalar va aksessuarlar #12", ru: "Щётки и аксессуары №12"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_12.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_12.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-13',
        name: {uz: "Shotkalar va aksessuarlar #13", ru: "Щётки и аксессуары №13"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_13.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_13.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-14',
        name: {uz: "Shotkalar va aksessuarlar #14", ru: "Щётки и аксессуары №14"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_14.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_14.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-15',
        name: {uz: "Shotkalar va aksessuarlar #15", ru: "Щётки и аксессуары №15"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_15.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_15.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-16',
        name: {uz: "Shotkalar va aksessuarlar #16", ru: "Щётки и аксессуары №16"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_16.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_16.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-17',
        name: {uz: "Shotkalar va aksessuarlar #17", ru: "Щётки и аксессуары №17"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_17.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_17.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-18',
        name: {uz: "Shotkalar va aksessuarlar #18", ru: "Щётки и аксессуары №18"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_18.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_18.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-19',
        name: {uz: "Shotkalar va aksessuarlar #19", ru: "Щётки и аксессуары №19"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_19.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_19.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-20',
        name: {uz: "Shotkalar va aksessuarlar #20", ru: "Щётки и аксессуары №20"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_20.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_20.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-21',
        name: {uz: "Shotkalar va aksessuarlar #21", ru: "Щётки и аксессуары №21"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_21.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_21.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-22',
        name: {uz: "Shotkalar va aksessuarlar #22", ru: "Щётки и аксессуары №22"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_22.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_22.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-23',
        name: {uz: "Shotkalar va aksessuarlar #23", ru: "Щётки и аксессуары №23"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_23.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_23.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-24',
        name: {uz: "Shotkalar va aksessuarlar #24", ru: "Щётки и аксессуары №24"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_24.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_24.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-25',
        name: {uz: "Shotkalar va aksessuarlar #25", ru: "Щётки и аксессуары №25"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_25.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_25.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-26',
        name: {uz: "Shotkalar va aksessuarlar #26", ru: "Щётки и аксессуары №26"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_26.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_26.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-27',
        name: {uz: "Shotkalar va aksessuarlar #27", ru: "Щётки и аксессуары №27"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_27.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_27.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-28',
        name: {uz: "Shotkalar va aksessuarlar #28", ru: "Щётки и аксессуары №28"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_28.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_28.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-29',
        name: {uz: "Shotkalar va aksessuarlar #29", ru: "Щётки и аксессуары №29"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_29.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_29.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-30',
        name: {uz: "Shotkalar va aksessuarlar #30", ru: "Щётки и аксессуары №30"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_30.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_30.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-31',
        name: {uz: "Shotkalar va aksessuarlar #31", ru: "Щётки и аксессуары №31"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_31.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_31.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-32',
        name: {uz: "Shotkalar va aksessuarlar #32", ru: "Щётки и аксессуары №32"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_32.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_32.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-33',
        name: {uz: "Shotkalar va aksessuarlar #33", ru: "Щётки и аксессуары №33"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_33.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_33.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-34',
        name: {uz: "Shotkalar va aksessuarlar #34", ru: "Щётки и аксессуары №34"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_34.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_34.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-35',
        name: {uz: "Shotkalar va aksessuarlar #35", ru: "Щётки и аксессуары №35"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_35.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_35.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-36',
        name: {uz: "Shotkalar va aksessuarlar #36", ru: "Щётки и аксессуары №36"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_36.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_36.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-38',
        name: {uz: "Shotkalar va aksessuarlar #38", ru: "Щётки и аксессуары №38"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_38.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_38.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-39',
        name: {uz: "Shotkalar va aksessuarlar #39", ru: "Щётки и аксессуары №39"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_39.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_39.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-40',
        name: {uz: "Shotkalar va aksessuarlar #40", ru: "Щётки и аксессуары №40"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_40.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_40.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-41',
        name: {uz: "Shotkalar va aksessuarlar #41", ru: "Щётки и аксессуары №41"},
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_41.png",
        images: ["/images/shotka_aksesuarlar/aksesuar_41.png"],
        description: {
            uz: "Shotka va aksessuarlar turkumidagi mahsulot. Aniq xususiyatlar mahsulot qadoqidagi ma’lumot asosida belgilanadi.",
            ru: "Товар из категории щёток и аксессуаров. Точные характеристики следует уточнять по информации на упаковке."
        },
        size: "—",
        features: [{
            uz: "Avtomobil saloni va aksessuarlari uchun",
            ru: "Для салона автомобиля и аксессуаров"
        }, {uz: 'Qadoqdagi ko‘rsatmaga amal qiling', ru: 'Следуйте инструкции на упаковке'}],
        featured: false,
        isNew: true
    }
];

export function filterProducts(list: Product[], query = '', category = '', brand = '', sort = 'popular') {
    const q = query.trim().toLocaleLowerCase();
    const result = list.filter(p => (!category || p.category === category) && (!brand || p.brand === brand) && (!q || [p.name.uz, p.name.ru, p.brand, p.description.uz, p.description.ru, ...Object.values(categories.find(c => c.slug === p.category)?.name ?? {})].some(v => v.toLocaleLowerCase().includes(q))));
    if (sort === 'alphabet') result.sort((a, b) => a.name.uz.localeCompare(b.name.uz));
    if (sort === 'new') result.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    return result;
}

export function pageHead(title: string, description: string) {
    const t = `${title} | iCan Detail`;
    return {
        title: t,
        description,
        openGraph: {title: t, description, type: 'website' as const},
        twitter: {card: 'summary_large_image' as const}
    };
}
