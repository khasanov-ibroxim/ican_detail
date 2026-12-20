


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
    price:string;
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
        name: {uz: 'Mikrofibra va Gubkalar', ru: 'Микрофибра и Губкы'},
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
export const brands = [
    'iCan Detail',
    'MACWAG',
    'SPACE COSMETICS',
    'CARPRO',
    'SDI',
    'DELI',
    'TAJIMA',
    'WILLSON',
    'POLYMER',
    'KDS',
    'Reliable',
];
export const brandSlug = (brand: string) => brand.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
export const products: Product[] = [

    {
        id: 'ican-avtokimyo-01',
        price:"1000",
        name: {uz: "UNION — Terini tozalagich", ru: "UNION — Очиститель кожи"},
        brand: 'UNION',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_1.jpg",
        images: ["/images/autoximiya/autoximiya_1.jpg"],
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
        price:"1000",
        name: {uz: "VENUS — Kislotali shampun", ru: "VENUS — Кислотный шампунь"},
        brand: 'VENUS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_2.jpg",
        images: ["/images/autoximiya/autoximiya_2.jpg"],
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
        price:"1000",
        name: {uz: "SABRE — Salon tozalovchisi", ru: "SABRE — Очиститель салона"},
        brand: 'SABRE',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_3.jpg",
        images: ["/images/autoximiya/autoximiya_3.jpg"],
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
        price:"1000",
        name: {uz: "NEBULA — Plastik himoyasi", ru: "NEBULA — Защита пластика"},
        brand: 'NEBULA',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_4.jpg",
        images: ["/images/autoximiya/autoximiya_4.jpg"],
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
        price:"1000",
        name: {
            uz: "FIREBALL — Extreme Show Car Shampoo",
            ru: "FIREBALL — Extreme Show Car Shampoo"
        },
        brand: 'FIREBALL',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_5.jpg",
        images: ["/images/autoximiya/autoximiya_5.jpg"],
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
        price:"1000",
        name: {
            uz: "FIREBALL — FX88 Graphene himoya qoplamasi",
            ru: "FIREBALL — Защитное покрытие FX88 Graphene"
        },
        brand: 'FIREBALL',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_6.jpg",
        images: ["/images/autoximiya/autoximiya_6.jpg"],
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
        price:"1000",
        name: {
            uz: "FIREBALL — HERA Keramik himoya qoplamasi",
            ru: "FIREBALL — HERA Керамическое защитное покрытие"
        },
        brand: 'FIREBALL',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_7.jpg",
        images: ["/images/autoximiya/autoximiya_7.jpg"],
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
        price:"1000",
        name: {
            uz: "iCan Detail — FILMON Plyonka o‘rnatish eritmasi",
            ru: "iCan Detail — FILMON Раствор для установки плёнки"
        },
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_9.jpg",
        images: [
            "/images/autoximiya/autoximiya_9.jpg",
            "/images/autoximiya/autoximiya_9_1.jpg"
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
        price:"1000",
        name: {
            uz: "iCan Detail — PPF Wrap Adhesive Remover",
            ru: "iCan Detail — Средство для удаления клея с PPF-плёнки"
        },
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_10.jpg",
        images: ["/images/autoximiya/autoximiya_10.jpg"],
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
        price:"1000",
        name: {uz: "Fiber Shampoo — Mikrofibra shampuni", ru: "Fiber Shampoo — Шампунь для микрофибры"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_11.jpg",
        images: ["/images/autoximiya/autoximiya_11.jpg"],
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
        price:"1000",
        name: {uz: "M440 Ultra Finishing Polish", ru: "M440 Ultra Finishing Polish"},
        brand: 'MACWAG',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_12.jpg",
        images: ["/images/autoximiya/autoximiya_12.jpg"],
        description: {uz: "Avtokimyo turkumidagi mahsulot. Aniq xususiyatlar va qo‘llash tartibi mahsulot qadoqidagi ma’lumot asosida belgilanadi.", ru: "Товар из категории автохимии. Точные характеристики и способ применения следует уточнять по информации на упаковке."},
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
        id: 'ican-avtokimyo-13',  price:"1000",
        name: {uz: "Nano Shampoo — Avtomobil shampuni", ru: "Nano Shampoo — Автомобильный шампунь"},
        brand: 'MACWAG',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_13.jpg",
        images: ["/images/autoximiya/autoximiya_13.jpg"],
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
        id: 'ican-avtokimyo-14',  price:"1000",
        name: {uz: "METEOR — Salon tozalagichi", ru: "METEOR — Очиститель салона"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_14.jpg",
        images: ["/images/autoximiya/autoximiya_14.jpg"],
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
        id: 'ican-avtokimyo-15',  price:"1000",
        name: {uz: "LEIA — Kvartsli sut", ru: "LEIA — Кварцевое молочко"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_15.jpg",
        images: ["/images/autoximiya/autoximiya_15.jpg"],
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
        id: 'ican-avtokimyo-16',  price:"1000",
        name: {uz: "Solar Film Adhesive Remover", ru: "Solar Film Adhesive Remover"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_16.jpg",
        images: ["/images/autoximiya/autoximiya_16.jpg"],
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
        id: 'ican-avtokimyo-17',  price:"1000",
        name: {uz: "ALIEN — Antisilikon", ru: "ALIEN — Антисиликон"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_17.jpg",
        images: ["/images/autoximiya/autoximiya_17.jpg"],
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
        id: 'ican-avtokimyo-18',  price:"1000",
        name: {uz: "ACID GLASS — Kislotali shisha tozalagich", ru: "ACID GLASS — Кислотный очиститель стекла"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_18.jpg",
        images: ["/images/autoximiya/autoximiya_18.jpg"],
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
        id: 'ican-avtokimyo-20',  price:"1000",
        name: {uz: "BELKA — Qo‘l yuvish uchun avto shampun", ru: "BELKA — Автошампунь для ручной мойки"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_20.jpg",
        images: ["/images/autoximiya/autoximiya_20.jpg"],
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
        id: 'ican-avtokimyo-31',  price:"1000",
        name: { uz: 'CARPRO C.Quartz Lite — Keramik qoplama', ru: 'CARPRO C.Quartz Lite — Керамическое покрытие' },
        brand: 'CARPRO',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_31.jpg',
        images: ['/images/autoximiya/autoximiya_31.jpg'],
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
        id: 'ican-avtokimyo-32',  price:"1000",
        name: { uz: 'MACWAG M210 — Kuchli polirovka pastasi', ru: 'MACWAG M210 — Абразивная полировальная паста' },
        brand: 'MACWAG',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_32.jpg',
        images: ['/images/autoximiya/autoximiya_32.jpg'],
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
        id: 'ican-avtokimyo-21',  price:"1000",
        name: { uz: 'SPACE COSMETICS APOLLO — Teri oziqlantiruvchi essensiya', ru: 'SPACE COSMETICS APOLLO — Питательная эссенция для кожи' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_21.jpg',
        images: ['/images/autoximiya/autoximiya_21.jpg'],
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
        id: 'ican-avtokimyo-22',  price:"1000",
        name: { uz: 'SPACE COSMETICS HYDRA — Keramik shampun', ru: 'SPACE COSMETICS HYDRA — Керамический шампунь' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_22.jpg',
        images: ['/images/autoximiya/autoximiya_22.jpg'],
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
        id: 'ican-avtokimyo-23',  price:"1000",
        name: { uz: 'SPACE COSMETICS ACID GLASS — Kislotali shisha tozalagich', ru: 'SPACE COSMETICS ACID GLASS — Кислотный очиститель стекла' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_23.jpg',
        images: ['/images/autoximiya/autoximiya_23.jpg'],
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
        id: 'ican-avtokimyo-24',  price:"1000",
        name: { uz: 'SPACE COSMETICS SATIN MATTER — Shinalar uchun qoraytiruvchi', ru: 'SPACE COSMETICS SATIN MATTER — Чернение шин' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_24.jpg',
        images: ['/images/autoximiya/autoximiya_24.jpg'],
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
        id: 'ican-avtokimyo-25',  price:"1000",
        name: { uz: 'SPACE COSMETICS ORION — PPF o‘rnatish geli', ru: 'SPACE COSMETICS ORION — Гель для установки PPF' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_25.jpg',
        images: ['/images/autoximiya/autoximiya_25.jpg'],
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
        id: 'ican-avtokimyo-26',  price:"1000",
        name: { uz: 'SPACE COSMETICS EMISSION — Salon konservanti', ru: 'SPACE COSMETICS EMISSION — Консервант салона' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_26.jpg',
        images: ['/images/autoximiya/autoximiya_26.jpg'],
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
        id: 'ican-avtokimyo-27',  price:"1000",
        name: { uz: 'SPACE COSMETICS MERZISE — Kam ko‘piklanadigan kimyoviy tozalagich', ru: 'SPACE COSMETICS MERZISE — Низкопенное средство для химчистки' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_27.jpg',
        images: ['/images/autoximiya/autoximiya_27.jpg'],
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
        id: 'ican-avtokimyo-30',  price:"1000",
        name: { uz: 'SPACE COSMETICS ANTI GRAVITY — Yelim va ifloslik tozalagich', ru: 'SPACE COSMETICS ANTI GRAVITY — Очиститель клея и загрязнений' },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: '/images/autoximiya/autoximiya_30.jpg',
        images: ['/images/autoximiya/autoximiya_30.jpg'],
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
        id: 'ican-avtokimyo-35',  price:"1000",
        name: {uz: "APOPHIS", ru: "APOPHIS"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_35.jpg",
        images: ["/images/autoximiya/autoximiya_35.jpg"],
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
        id: 'ican-avtokimyo-37',  price:"1000",
        name: {uz: "Avtokimyo #37", ru: "Автохимия №37"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_37.jpg",
        images: ["/images/autoximiya/autoximiya_37.jpg"],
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
        id: 'ican-avtokimyo-38',  price:"1000",
        name: {uz: "UMBRA", ru: "UMBRA"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_38.jpg",
        images: ["/images/autoximiya/autoximiya_38.jpg"],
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
        id: 'ican-avtokimyo-39',  price:"1000",
        name: {uz: "ZOLTAN", ru: "ZOLTAN"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_39.jpg",
        images: ["/images/autoximiya/autoximiya_39.jpg"],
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
        id: 'ican-avtokimyo-40',  price:"1000",
        name: {uz: "CHALLENGER", ru: "CHALLENGER"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_40.jpg",
        images: ["/images/autoximiya/autoximiya_40.jpg"],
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
        id: 'ican-avtokimyo-42',  price:"1000",
        name: {uz: "ADHESIVE REMOVER", ru: "ADHESIVE REMOVER"},
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_42.jpg",
        images: ["/images/autoximiya/autoximiya_42.jpg"],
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
        id: 'ican-avtokimyo-43',  price:"1000",
        name: {uz: "SPECTRUM", ru: "SPECTRUM"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_43.jpg",
        images: [
            "/images/autoximiya/autoximiya_43.jpg",
            "/images/autoximiya/autoximiya_33.jpg"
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
        id: 'ican-avtokimyo-44',  price:"1000",
        name: {uz: "TANOS", ru: "TANOS"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_44.jpg",
        images: ["/images/autoximiya/autoximiya_44.jpg"],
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
        id: 'ican-avtokimyo-45',  price:"1000",
        name: {uz: "APS", ru: "APS"},
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_45.jpg",
        images: ["/images/autoximiya/autoximiya_45.jpg"],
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
        id: 'ican-avtokimyo-46',  price:"1000",
        name: {uz: 'Koch Chemie H9 02 Heavy Cut — abraziv pasta', ru: 'Koch Chemie H9 02 Heavy Cut — абразивная паста'},
        brand: 'Koch Chemie',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_46.jpg",
        images: ["/images/autoximiya/autoximiya_46.jpg"],
        description: {uz: "Kuchli kesish xususiyatiga ega, chuqur tirnalishlarni bartaraf etishga mo‘ljallangan silikon­siz abraziv polirovka pastasi.", ru: "Абразивная полировальная паста без силикона с высокой режущей способностью для удаления глубоких царапин."},
        size: "—",
        features: [{uz: "Kuchli kesish quvvati", ru: "Высокая режущая способность"}, {uz: "Silikonsiz formula", ru: "Формула без силикона"}, {uz: "Turli bo‘yoq turlariga mos", ru: "Подходит для разных типов лакокрасочного покрытия"}],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-48',  price:"1000",
        name: {uz: 'Space Cosmetics Apophis — bitum dog‘larini tozalagich', ru: 'Space Cosmetics Apophis — очиститель битумных пятен'},
        brand: 'Space Cosmetics',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_48.jpg",
        images: ["/images/autoximiya/autoximiya_48.jpg"],
        description: {uz: "Kuzov yuzasidagi bitum, smola va yo‘l dog‘larini tozalash uchun mo‘ljallangan vosita.", ru: "Средство для удаления битума, смолы и дорожных загрязнений с кузова автомобиля."},
        size: "500 ml",
        features: [{uz: "Bitum va smola dog‘larini ketkazadi", ru: "Удаляет пятна битума и смолы"}, {uz: "Bo‘yoq va lak qatlamiga ehtiyotkor", ru: "Бережно воздействует на лакокрасочное покрытие"}, {uz: "Qoldiqsiz tozalash", ru: "Очищает без следов"}],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-49',  price:"1000",
        name: {uz: 'Space Cosmetics Comet — shisha tozalagich', ru: 'Space Cosmetics Comet — очиститель стекол'},
        brand: 'Space Cosmetics',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_49.jpg",
        images: ["/images/autoximiya/autoximiya_49.jpg"],
        description: {uz: "Avtomobil oynalari va shisha yuzalardagi yog‘, kir hamda dog‘larni tozalash uchun vosita.", ru: "Средство для очистки автомобильных стекол от жира, грязи и различных загрязнений."},
        size: "500 ml",
        features: [{uz: "Shisha yuzalarni samarali tozalaydi", ru: "Эффективно очищает стеклянные поверхности"}, {uz: "Iz qoldirmaydi", ru: "Не оставляет разводов"}, {uz: "Oyna va ko‘zgular uchun mos", ru: "Подходит для стекол и зеркал"}],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-53',  price:"1000",
        name: {uz: 'Car Guys Tire Shine — shina parvarish vositasi', ru: 'Car Guys Tire Shine — средство для ухода за шинами'},
        brand: 'Car Guys',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_53.jpg",
        images: ["/images/autoximiya/autoximiya_53.jpg"],
        description: {uz: "Avtomobil shinalariga toza va yaltiroq ko‘rinish berish uchun mo‘ljallangan parvarish vositasi.", ru: "Средство для ухода за автомобильными шинами, придающее им чистый и блестящий вид."},
        size: "—",
        features: [{uz: "Shinalarga yaltiroq ko‘rinish beradi", ru: "Придает шинам блеск"}, {uz: "Qo‘llash qulay", ru: "Удобно в применении"}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-54',  price:"1000",
        name: {uz: 'Space Cosmetics Hubble — shisha tozalagich', ru: 'Space Cosmetics Hubble — очиститель стекол'},
        brand: 'Space Cosmetics',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_54.jpg",
        images: ["/images/autoximiya/autoximiya_54.jpg"],
        description: {uz: "Shisha yuzalarni chuqur tozalash, dog‘ va izlarni kamaytirish uchun mo‘ljallangan vosita.", ru: "Средство для глубокой очистки стеклянных поверхностей от пятен и следов."},
        size: "200 ml",
        features: [{uz: "Shisha yuzalarni chuqur tozalaydi", ru: "Глубоко очищает стеклянные поверхности"}, {uz: "Iz qoldirmaydi", ru: "Не оставляет следов"}, {uz: "Shaffoflikni yaxshilaydi", ru: "Улучшает прозрачность"}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-55',  price:"1000",
        name: {uz: 'Space Cosmetics Mars — sitrusli tozalagich', ru: 'Space Cosmetics Mars — цитрусовый очиститель'},
        brand: 'Space Cosmetics',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_55.jpg",
        images: ["/images/autoximiya/autoximiya_55.jpg"],
        description: {uz: "Sitrus asosidagi tozalagich. Yuzalardagi yog‘ va turli ifloslanishlarni ketkazishga yordam beradi.", ru: "Очиститель на основе цитрусовых компонентов для удаления жира и различных загрязнений с поверхностей."},
        size: "400 ml",
        features: [{uz: "Yog‘ va kirlarni samarali eritadi", ru: "Эффективно растворяет жир и грязь"}, {uz: "Qoldiqsiz tozalash", ru: "Очищает без остатка"}, {uz: "Bo‘yoq va plastik uchun mos", ru: "Подходит для лакокрасочных и пластиковых поверхностей"}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-56',  price:"1000",
        name: {uz: 'Space Cosmetics Chronos — polirovka pastasi', ru: 'Space Cosmetics Chronos — полировальная паста'},
        brand: 'Space Cosmetics',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_56.jpg",
        images: ["/images/autoximiya/autoximiya_56.jpg"],
        description: {uz: "Alyuminiy va xrom yuzalarni jilolash, silliq va yaltiroq natija olish uchun polirovka pastasi.", ru: "Полировальная паста для придания гладкости и блеска поверхностям из алюминия и хрома."},
        size: "200 ml",
        features: [{uz: "Alyuminiy va xrom yuzalarni jilolaydi", ru: "Полирует поверхности из алюминия и хрома"}, {uz: "Tekis va yaltiroq sirt hosil qiladi", ru: "Создает ровную блестящую поверхность"}, {uz: "Metall yuzalar uchun", ru: "Для металлических поверхностей"}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-57',  price:"1000",
        name: {uz: 'MacWag M210 Heavy Cut Compound — polirovka pastasi', ru: 'MacWag M210 Heavy Cut Compound — полировальная паста'},
        brand: 'MacWag',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_57.jpg",
        images: ["/images/autoximiya/autoximiya_57.jpg"],
        description: {uz: "Chuqur tirnalishlarni kamaytirish va lak-bo‘yoq qoplamasini polirovka qilish uchun kuchli abraziv pasta.", ru: "Абразивная паста для удаления глубоких царапин и полировки лакокрасочного покрытия."},
        size: "—",
        features: [{uz: "Chuqur tirnalishlarni bartaraf etadi", ru: "Устраняет глубокие царапины"}, {uz: "Kuchli kesish quvvati", ru: "Высокая режущая способность"}, {uz: "Bo‘yoq qatlamiga mos", ru: "Подходит для лакокрасочного покрытия"}],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-59',  price:"1000",
        name: {uz: 'Fireball Extreme Show Car Shampoo — avtomobil shampuni', ru: 'Fireball Extreme Show Car Shampoo — автомобильный шампунь'},
        brand: 'Fireball',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_59.jpg",
        images: ["/images/autoximiya/autoximiya_59.jpg"],
        description: {uz: "Avtomobil kuzovini yuvish uchun kuchli ko‘pik hosil qiluvchi konsentrlangan shampun.", ru: "Концентрированный автомобильный шампунь с обильной пеной для мойки кузова."},
        size: "1 L",
        features: [{uz: "Kuchli va zich ko‘pik hosil qiladi", ru: "Образует обильную плотную пену"}, {uz: "Bo‘yoq qoplamasiga ehtiyotkor", ru: "Бережно относится к лакокрасочному покрытию"}, {uz: "1:1000 gacha suyultirish nisbati", ru: "Разведение до 1:1000"}],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-60',  price:"1000",
        name: {uz: 'MacWag Nano Shampoo — avtomobil shampuni', ru: 'MacWag Nano Shampoo — автомобильный шампунь'},
        brand: 'MacWag',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_60.jpg",
        images: ["/images/autoximiya/autoximiya_60.jpg","/images/autoximiya/autoximiya_60_1.jpg"],
        description: {uz: "Avtomobil kuzovini yuvish uchun nano shampun. Kir va yog‘ qoldiqlarini tozalashga mo‘ljallangan.", ru: "Нано-шампунь для мойки кузова автомобиля, предназначенный для удаления грязи и жировых загрязнений."},
        size: "—",
        features: [{uz: "Kuchli ko‘pik hosil qiladi", ru: "Образует обильную пену"}, {uz: "Kir va yog‘larni yuvishga yordam beradi", ru: "Помогает удалять грязь и жир"}, {uz: "Qoldiq qoldirmaslikka mo‘ljallangan", ru: "Предназначен для мойки без заметных остатков"}],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-62',  price:"1000",
        name: {
            uz: 'FOAM DISPENSER — Ko‘pik dozatori',
            ru: 'FOAM DISPENSER — Пенный дозатор'
        },
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_62.jpg",
        images: ["/images/autoximiya/autoximiya_62.jpg"],
        description: {
            uz: "Avtokimyo vositalaridan mayin va zich ko‘pik hosil qilish uchun mo‘ljallangan, qayta ishlatiladigan ko‘pik dozatori. Qulay nasos mexanizmi va shaffof korpusga ega.",
            ru: "Многоразовый пенный дозатор для создания мягкой и плотной пены из средств автохимии. Оснащён удобным насосным механизмом и прозрачным корпусом."
        },
        size: "175 ml",
        features: [
            {
                uz: "Mayin va zich ko‘pik hosil qiladi",
                ru: "Создаёт мягкую и плотную пену"
            },
            {
                uz: "Qulay va silliq bosish mexanizmi",
                ru: "Удобный и плавный механизм нажатия"
            },
            {
                uz: "Mustahkam va sifatli korpus",
                ru: "Прочный и качественный корпус"
            },
            {
                uz: "Qayta ishlatish mumkin",
                ru: "Многоразовое использование"
            }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-65',  price:"1000",
        name: {
            uz: 'M440 — Yakuniy polirovka pastasi',
            ru: 'M440 — Финишная полировальная паста'
        },
        brand: 'MACWAG',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_65.jpg",
        images: ["/images/autoximiya/autoximiya_65.jpg"],
        description: {
            uz: "Avtomobil bo‘yoq qoplamasiga yakuniy ishlov berish uchun mo‘ljallangan yuqori samarali polirovka pastasi. Chuqur tirnalish izlarini kamaytirib, silliq va yaltiroq sirt hosil qiladi.",
            ru: "Высокоэффективная финишная полировальная паста для обработки лакокрасочного покрытия автомобиля. Уменьшает следы глубоких царапин и создаёт гладкую блестящую поверхность."
        },
        size: "—",
        features: [
            {
                uz: "Chuqur tirnalish izlarini bartaraf etadi",
                ru: "Устраняет следы глубоких царапин"
            },
            {
                uz: "Silliq va yaltiroq sirt hosil qiladi",
                ru: "Создаёт гладкую и блестящую поверхность"
            },
            {
                uz: "Bo‘yoq qatlamiga xavfsiz",
                ru: "Безопасна для лакокрасочного покрытия"
            },
            {
                uz: "Silikonsiz formula",
                ru: "Формула без силикона"
            }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-67',  price:"1000",
        name: {
            uz: 'SPECTRUM — Konditsioner effektli tozalagich',
            ru: 'SPECTRUM — Очиститель с кондиционирующим эффектом'
        },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_67.jpg",
        images: ["/images/autoximiya/autoximiya_67.jpg"],
        description: {
            uz: "Avtomobil yuzalarini tozalash uchun mo‘ljallangan, konditsioner effektiga ega kimyoviy tozalagich.",
            ru: "Химический очиститель для автомобильных поверхностей с кондиционирующим эффектом."
        },
        size: "500 ml",
        features: [
            {
                uz: "Konditsioner effektiga ega",
                ru: "Обладает кондиционирующим эффектом"
            },
            {
                uz: "Avtomobil yuzalarini tozalash uchun",
                ru: "Для очистки автомобильных поверхностей"
            }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-68',  price:"1000",
        name: {
            uz: 'PULSAR — Polimerli keramik sprey',
            ru: 'PULSAR — Полимерный керамический спрей'
        },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_68.jpg",
        images: [
            "/images/autoximiya/autoximiya_68.jpg",
            "/images/autoximiya/autoximiya_68_1.jpg"
        ],
        description: {
            uz: "Avtomobil kuzovini himoyalash va unga chuqur yaltiroqlik berish uchun mo‘ljallangan polimerli keramik sprey. Kuchli gidrofob effekt hosil qilib, yuzani uzoq muddat himoya qilishga yordam beradi.",
            ru: "Полимерный керамический спрей для защиты кузова автомобиля и придания ему глубокого блеска. Создаёт выраженный гидрофобный эффект и обеспечивает длительную защиту поверхности."
        },
        size: "500 ml",
        features: [
            {
                uz: "Kuzovni himoya qiladi",
                ru: "Защищает кузов автомобиля"
            },
            {
                uz: "Kuchli gidrofob effekt",
                ru: "Сильный гидрофобный эффект"
            },
            {
                uz: "Chuqur yaltiroqlik beradi",
                ru: "Придаёт глубокий блеск"
            },
            {
                uz: "Uzoq muddatli himoya",
                ru: "Длительная защита"
            }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-69',  price:"1000",
        name: {
            uz: 'VENUS — Qo‘lda yuvish uchun kislotali shampun',
            ru: 'VENUS — Кислотный шампунь для ручной мойки'
        },
        brand: 'SPACE COSMETICS',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_69.jpg",
        images: ["/images/autoximiya/autoximiya_69.jpg"],
        description: {
            uz: "Avtomobil kuzovini qo‘lda yuvish uchun mo‘ljallangan kislotali shampun. Avtomobilni yuvish jarayonida foydalaniladi.",
            ru: "Кислотный шампунь, предназначенный для ручной мойки кузова автомобиля."
        },
        size: "500 ml",
        features: [
            {
                uz: "Qo‘lda yuvish uchun mo‘ljallangan",
                ru: "Предназначен для ручной мойки"
            },
            {
                uz: "Kislotali tarkib",
                ru: "Кислотный состав"
            },
            {
                uz: "Avtomobil kuzovini yuvish uchun",
                ru: "Для мойки кузова автомобиля"
            }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-avtokimyo-70',  price:"1000",
        name: {
            uz: "Headlight Renovation — Fara tiklovchi vosita",
            ru: "Headlight Renovation — Средство для восстановления фар"
        },
        brand: 'iCan Detail',
        category: 'avtokimyo',
        image: "/images/autoximiya/autoximiya_70.jpg",
        images: ["/images/autoximiya/autoximiya_70.jpg"],
        description: {
            uz: "Avtomobil va mototsikl faralarini tiklash uchun maxsus vosita. Xiralashgan va sarg‘aygan faralarning tiniqligi hamda yaltiroqligini tiklashga yordam beradi. 150 ml.",
            ru: "Специальное средство для восстановления автомобильных и мотоциклетных фар. Помогает вернуть прозрачность и блеск помутневшим и пожелтевшим фарам. Объём — 150 мл."
        },
        size: "150 ml",
        features: [
            {
                uz: "Faralarning tiniqligi va yaltiroqligini tiklaydi",
                ru: "Восстанавливает прозрачность и блеск фар"
            },
            {
                uz: "Sarg‘aygan qatlamni ketkazishga yordam beradi",
                ru: "Помогает удалить пожелтение"
            },
            {
                uz: "Uzoq muddatli natija",
                ru: "Долговременный результат"
            },
            {
                uz: "Avtomobil va mototsikllar uchun mos",
                ru: "Подходит для автомобилей и мотоциклов"
            }
        ],
        featured: false,
        isNew: true
    },


    {
        id: 'ican-polirovka-03',  price:"1000",
        name: {
            uz: 'WILLSON PRX Super — qattiq karnauba voskasi',
            ru: 'WILLSON PRX Super — твёрдый карнаубский воск'
        },
        brand: 'WILLSON',
        category: 'polirovka',
        image: '/images/polirovka/polirovka_3.jpg',
        images: ['/images/polirovka/polirovka_3.jpg'],
        description: {
            uz: 'Avtomobil kuzoviga chuqur yaltiroqlik berish va himoya qatlamini hosil qilish uchun qattiq karnauba voskasi.',
            ru: 'Твёрдый карнаубский воск для придания кузову глубокого блеска и создания защитного слоя.'
        },
        size: '—',
        features: [
            { uz: 'Chuqur va oynadek yaltiroqlik', ru: 'Глубокий зеркальный блеск' },
            { uz: 'Suv va kirni qaytarishga yordam beradi', ru: 'Помогает отталкивать воду и грязь' },
            { uz: 'Karnauba asosidagi vosk', ru: 'Воск на основе карнаубы' }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-polirovka-04',  price:"1000",
        name: {
            uz: 'POLYMER Gold — qora idishdagi qattiq avto mum',
            ru: 'POLYMER Gold — твёрдый воск в чёрной банке'
        },
        brand: 'POLYMER',
        category: 'polirovka',
        image: '/images/polirovka/polirovka_4.jpg',
        images: ['/images/polirovka/polirovka_4.jpg'],
        description: {
            uz: 'Avtomobil kuzoviga yaltiroqlik berish va suvni qaytaruvchi himoya xususiyatini ta’minlash uchun qattiq avto mum.',
            ru: 'Твёрдый автомобильный воск для придания блеска и водоотталкивающей защиты кузова.'
        },
        size: '—',
        features: [
            { uz: 'Yorqin yaltiroqlik', ru: 'Яркий блеск' },
            { uz: 'Uzoq muddatli himoya', ru: 'Длительная защита' },
            { uz: 'Suv va kirni itaradi', ru: 'Отталкивает воду и грязь' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-05',  price:"1000",
        name: {
            uz: 'POLYMER Gold — kumush idishdagi qattiq avto mum',
            ru: 'POLYMER Gold — твёрдый воск в серебристой банке'
        },
        brand: 'POLYMER',
        category: 'polirovka',
        image: '/images/polirovka/polirovka_5.jpg',
        images: ['/images/polirovka/polirovka_5.jpg'],
        description: {
            uz: 'Avtomobil kuzovini parvarishlash, yaltiroqlik berish va himoya qilish uchun qattiq avto mum.',
            ru: 'Твёрдый автомобильный воск для ухода за кузовом, придания блеска и защиты.'
        },
        size: '—',
        features: [
            { uz: 'Chuqur yaltiroqlik', ru: 'Глубокий блеск' },
            { uz: 'Suvni qaytaruvchi xususiyat', ru: 'Водоотталкивающий эффект' },
            { uz: 'Kuzov himoyasi', ru: 'Защита кузова' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-08',  price:"1000",
        name: {
            uz: 'TAJIMA CBE-K10 — tig‘lar to‘plami',
            ru: 'TAJIMA CBE-K10 — комплект лезвий'
        },
        brand: 'TAJIMA',
        category: 'polirovka',
        image: '/images/polirovka/polirovka_8.jpg',
        images: ['/images/polirovka/polirovka_8.jpg'],
        description: {
            uz: 'TAJIMA CBE-K10 rusumli kesuvchi asbob uchun maxsus almashtiriladigan tig‘lar.',
            ru: 'Сменные лезвия для режущего инструмента TAJIMA CBE-K10.'
        },
        size: '10 dona',
        features: [
            { uz: '9 mm o‘lcham', ru: 'Размер 9 мм' },
            { uz: '30° tig‘ burchagi', ru: 'Угол лезвия 30°' },
            { uz: 'Qadoqda 10 dona', ru: '10 штук в упаковке' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-09',  price:"1000",
        name: {
            uz: 'Detailing Tool Set — 4 dona asbob',
            ru: 'Detailing Tool Set — набор из 4 инструментов'
        },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: '/images/polirovka/polirovka_9.jpg',
        images: ['/images/polirovka/polirovka_9.jpg'],
        description: {
            uz: 'PPF va avtomobil plyonkalari bilan ishlash uchun to‘rtta maxsus detailing asbobidan iborat to‘plam.',
            ru: 'Набор из четырёх специальных инструментов для работы с PPF и автомобильными плёнками.'
        },
        size: '4 dona',
        features: [
            { uz: '4 xil asbob', ru: '4 разных инструмента' },
            { uz: 'PPF va plyonka ishlari uchun', ru: 'Для работы с PPF и плёнками' },
            { uz: 'Aniq ishlov berish', ru: 'Точная обработка' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-10',  price:"1000",
        name: {
            uz: 'PPF Spatula Set — 3 dona',
            ru: 'PPF Spatula Set — 3 шпателя'
        },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: '/images/polirovka/polirovka_10.jpg',
        images: ['/images/polirovka/polirovka_10.jpg'],
        description: {
            uz: 'PPF plyonkasini o‘rnatish va tekislash uchun uch xil o‘lchamdagi spatulalar to‘plami.',
            ru: 'Набор из трёх шпателей разных размеров для установки и разглаживания PPF-плёнки.'
        },
        size: '3 dona',
        features: [
            { uz: '3 xil o‘lcham', ru: '3 разных размера' },
            { uz: 'Egiluvchan material', ru: 'Гибкий материал' },
            { uz: 'PPF o‘rnatish uchun', ru: 'Для установки PPF' }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-polirovka-11',  price:"1000",
        name: {
            uz: 'Gazli gorelka — iCan Detail',
            ru: 'Газовая горелка — iCan Detail'
        },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: '/images/polirovka/polirovka_11.jpg',
        images: ['/images/polirovka/polirovka_11.jpg'],
        description: {
            uz: 'Detailing va PPF ishlari uchun gaz bilan to‘ldiriladigan ixcham gorelka.',
            ru: 'Компактная газовая горелка для детейлинга и работ с PPF.'
        },
        size: '—',
        features: [
            { uz: 'Gaz bilan to‘ldiriladi', ru: 'Заправляется газом' },
            { uz: 'Olov quvvatini sozlash', ru: 'Регулировка мощности пламени' },
            { uz: 'Ixcham dizayn', ru: 'Компактный дизайн' }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-13',  price:"1000",
        name: {
            uz: 'COB Working Light — LED ishchi chiroq',
            ru: 'COB Working Light — светодиодный рабочий фонарь'
        },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: '/images/polirovka/polirovka_13.jpg',
        images: ['/images/polirovka/polirovka_13.jpg'],
        description: {
            uz: 'Avtomobil detailing va texnik ishlarida foydalanish uchun kuchli COB LED ishchi chiroq.',
            ru: 'Мощный рабочий COB LED-фонарь для детейлинга и технических работ.'
        },
        size: '—',
        features: [
            { uz: 'Kuchli COB yorug‘lik', ru: 'Яркий COB-свет' },
            { uz: 'USB orqali qayta zaryadlanadi', ru: 'Перезаряжается через USB' },
            { uz: 'Ikki xil yoritish rejimi', ru: 'Два режима освещения' },
            { uz: 'Qulay tayanch', ru: 'Удобная подставка' },
            { uz: 'Mustahkam korpus', ru: 'Прочный корпус' }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-polirovka-14',  price:"1000",
        name: { uz: "PPF uchun dastali rakel", ru: "Ракель с ручкой для PPF" },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_14.jpg",
        images: ["/images/polirovka/polirovka_14.jpg"],
        description: {
            uz: "PPF va avtomobil plyonkalarini o‘rnatish hamda yuzalarni tekislash uchun dastali plastik rakel.",
            ru: "Пластиковый ракель с ручкой для установки PPF и автомобильных плёнок, а также разглаживания поверхностей."
        },
        size: "—",
        features: [
            { uz: "Qulay dastali konstruksiya", ru: "Удобная конструкция с ручкой" },
            { uz: "Plyonka o‘rnatish uchun", ru: "Для установки плёнки" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-15',  price:"1000",
        name: { uz: "Plastik rakel", ru: "Пластиковый ракель" },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_15.jpg",
        images: ["/images/polirovka/polirovka_15.jpg"],
        description: {
            uz: "Avtomobil plyonkalari va PPF materiallarini tekislash uchun plastik rakel.",
            ru: "Пластиковый ракель для разглаживания автомобильных и PPF-плёнок."
        },
        size: "—",
        features: [
            { uz: "Plastik korpus", ru: "Пластиковый корпус" },
            { uz: "Plyonka bilan ishlash uchun", ru: "Для работы с плёнкой" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-16',  price:"1000",
        name: { uz: "Maskalovchi sariq lenta", ru: "Жёлтая малярная лента" },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_16.jpg",
        images: ["/images/polirovka/polirovka_16.jpg"],
        description: {
            uz: "Avtomobil detailing va plyonka o‘rnatish jarayonlarida yuzalarni vaqtincha ajratish va himoyalash uchun lenta.",
            ru: "Лента для временного разделения и защиты поверхностей при детейлинге и установке плёнки."
        },
        size: "—",
        features: [
            { uz: "Maskalash ishlari uchun", ru: "Для малярных работ" },
            { uz: "Detailing jarayonida foydalanish uchun", ru: "Для использования при детейлинге" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-19',  price:"1000",
        name: { uz: "Metall ushlagichli qirg‘ich", ru: "Скребок с металлической ручкой" },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_19.jpg",
        images: ["/images/polirovka/polirovka_19.jpg"],
        description: {
            uz: "Avtomobil plyonkalari bilan ishlash va yuzalarni tozalash uchun metall ushlagichli qirg‘ich.",
            ru: "Скребок с металлической ручкой для работы с автомобильными плёнками и очистки поверхностей."
        },
        size: "—",
        features: [
            { uz: "Metall konstruksiya", ru: "Металлическая конструкция" },
            { uz: "Qulay ushlagich", ru: "Удобная ручка" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-21',  price:"1000",
        name: { uz: "PPF ustalari uchun asboblar sumkasi", ru: "Сумка для инструментов PPF-мастера" },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_21.jpg",
        images: ["/images/polirovka/polirovka_21.jpg","/images/polirovka/polirovka_21_1.jpg"],
        description: {
            uz: "PPF va avtomobil detailing ustalari uchun rakel, tig‘ va boshqa ish qurollarini saqlashga mo‘ljallangan ko‘p bo‘limli sumka.",
            ru: "Многосекционная сумка для хранения ракелей, лезвий и других инструментов мастера PPF и автомобильного детейлинга."
        },
        size: "—",
        features: [
            { uz: "Bir nechta saqlash bo‘limlari", ru: "Несколько отделений для хранения" },
            { uz: "Asboblarni tartibli saqlash", ru: "Удобное хранение инструментов" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-22',  price:"1000",
        name: { uz: "SDI K361 — kesuvchi tig‘lar", ru: "SDI K361 — сменные лезвия" },
        brand: 'SDI',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_22.jpg",
        images: ["/images/polirovka/polirovka_22.jpg"],
        description: {
            uz: "SDI K361 modelidagi 9 mm segmentli almashtiriladigan kesuvchi tig‘lar. Qadoqda 100 dona.",
            ru: "Сменные сегментированные лезвия SDI K361 шириной 9 мм. В упаковке 100 штук."
        },
        size: "9 mm · 100 dona",
        features: [
            { uz: "9 mm standart o‘lcham", ru: "Стандартный размер 9 мм" },
            { uz: "Segmentli tig‘lar", ru: "Сегментированные лезвия" },
            { uz: "100 dona qadoq", ru: "Упаковка 100 штук" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-23',  price:"1000",
        name: { uz: "Sariq PPF rakeli", ru: "Жёлтый ракель для PPF" },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_23.jpg",
        images: ["/images/polirovka/polirovka_23.jpg"],
        description: {
            uz: "PPF va avtomobil himoya plyonkalarini o‘rnatishda suv va havo pufakchalarini chiqarish uchun yumshoq qirrali rakel.",
            ru: "Ракель с мягким краем для удаления воды и воздушных пузырей при установке PPF и защитных автомобильных плёнок."
        },
        size: "—",
        features: [
            { uz: "Yumshoq ishchi qism", ru: "Мягкая рабочая часть" },
            { uz: "Plyonkani tekislash uchun", ru: "Для разглаживания плёнки" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-24',  price:"1000",
        name: { uz: "PPF magnit ushlagich", ru: "Магнитный держатель для PPF" },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_24.jpg",
        images: ["/images/polirovka/polirovka_24.jpg"],
        description: {
            uz: "PPF va vinil plyonkalarni o‘rnatish jarayonida plyonkani kerakli holatda ushlab turish uchun magnitli moslama.",
            ru: "Магнитное приспособление для фиксации PPF и виниловой плёнки в нужном положении при установке."
        },
        size: "—",
        features: [
            { uz: "Kuchli magnit", ru: "Мощный магнит" },
            { uz: "Plyonkani mahkamlash uchun", ru: "Для фиксации плёнки" },
            { uz: "Qayta foydalanish mumkin", ru: "Многоразовое использование" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-26',  price:"1000",
        name: { uz: "Oq-ko‘k plastik rakel", ru: "Бело-синий пластиковый ракель" },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_26.jpg",
        images: ["/images/polirovka/polirovka_26.jpg"],
        description: {
            uz: "Avtomobil plyonkalarini o‘rnatish va tekislash uchun ergonomik shakldagi plastik rakel.",
            ru: "Пластиковый ракель эргономичной формы для установки и разглаживания автомобильных плёнок."
        },
        size: "—",
        features: [
            { uz: "Ergonomik shakl", ru: "Эргономичная форма" },
            { uz: "Plastik korpus", ru: "Пластиковый корпус" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-27',  price:"1000",
        name: { uz: "PPF uchun uch dona shpatel", ru: "Набор из трёх шпателей для PPF" },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_27.jpg",
        images: ["/images/polirovka/polirovka_27.jpg"],
        description: {
            uz: "PPF va vinil plyonkalarni o‘rnatish hamda turli yuzalarni tekislash uchun uch dona plastik shpatel to‘plami.",
            ru: "Набор из трёх пластиковых шпателей для установки PPF и виниловых плёнок, а также разглаживания различных поверхностей."
        },
        size: "3 dona",
        features: [
            { uz: "Uch xil o‘lchamdagi shpatel", ru: "Три шпателя разных размеров" },
            { uz: "Plyonka bilan ishlash uchun", ru: "Для работы с плёнкой" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-28',  price:"1000",
        name: {
            uz: "iCan Detail — Mixing Cup 500 ml",
            ru: "iCan Detail — Мерный стакан 500 мл"
        },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_28.jpg",
        images: ["/images/polirovka/polirovka_28.jpg"],
        description: {
            uz: "Avtokimyo va detailing vositalarini aniq o‘lchash hamda aralashtirish uchun 500 ml hajmli shaffof o‘lchov stakani.",
            ru: "Прозрачный мерный стакан объёмом 500 мл для точного измерения и смешивания автохимии и детейлинг-средств."
        },
        size: "500 ml",
        features: [
            {uz: "500 ml gacha o‘lchov shkalasi", ru: "Шкала измерения до 500 мл"},
            {uz: "Aniq o‘lchash imkoniyati", ru: "Точное измерение"},
            {uz: "Qayta foydalanish mumkin", ru: "Многоразовое использование"},
            {uz: "Kimyoviy vositalarga chidamli", ru: "Устойчив к химическим средствам"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-29',  price:"1000",
        name: {
            uz: "iCan Detail — Mixing Cup 200 ml",
            ru: "iCan Detail — Мерный стакан 200 мл"
        },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_29.jpg",
        images: ["/images/polirovka/polirovka_29.jpg"],
        description: {
            uz: "Detailing vositalarini kichik hajmda aniq o‘lchash va aralashtirish uchun 200 ml hajmli shaffof o‘lchov stakani.",
            ru: "Прозрачный мерный стакан объёмом 200 мл для точного измерения и смешивания небольшого количества детейлинг-средств."
        },
        size: "200 ml",
        features: [
            {uz: "200 ml gacha o‘lchov shkalasi", ru: "Шкала измерения до 200 мл"},
            {uz: "Aniq o‘lchash", ru: "Точное измерение"},
            {uz: "Qayta foydalanish mumkin", ru: "Многоразовое использование"},
            {uz: "Shaffof va qulay korpus", ru: "Прозрачный и удобный корпус"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-30',  price:"1000",
        name: {
            uz: "DELI 320 — 9 mm kesuvchi pichoq",
            ru: "DELI 320 — Нож 9 мм"
        },
        brand: 'DELI',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_30.jpg",
        images: ["/images/polirovka/polirovka_30.jpg"],
        description: {
            uz: "PPF, vinil va boshqa plyonkalar bilan ishlash uchun mo‘ljallangan 9 mm kesuvchi pichoq. Qulay ushlagichi va ixcham korpusi mavjud.",
            ru: "Режущий нож шириной 9 мм для работы с PPF, винилом и другими плёнками. Оснащён удобной рукояткой и компактным корпусом."
        },
        size: "9 mm",
        features: [
            {uz: "9 mm kesuvchi tig‘", ru: "Лезвие шириной 9 мм"},
            {uz: "Qulay ushlagich", ru: "Удобная рукоятка"},
            {uz: "Aniq kesish uchun", ru: "Для точной резки"},
            {uz: "Plyonka ishlari uchun mos", ru: "Подходит для работы с плёнками"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-33',  price:"1000",
        name: {
            uz: "TAJIMA Endura Blade LB39H — tig‘lar",
            ru: "TAJIMA Endura Blade LB39H — лезвия"
        },
        brand: 'TAJIMA',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_33.jpg",
        images: ["/images/polirovka/polirovka_33.jpg"],
        description: {
            uz: "TAJIMA LB39H Endura Blade almashtiriladigan tig‘lar to‘plami. 9 mm kenglikdagi va 30° burchakli tig‘lar.",
            ru: "Комплект сменных лезвий TAJIMA LB39H Endura Blade. Лезвия шириной 9 мм с углом заточки 30°."
        },
        size: "9 mm / 10 dona",
        features: [
            {uz: "LB39H modeli", ru: "Модель LB39H"},
            {uz: "9 mm kenglik", ru: "Ширина 9 мм"},
            {uz: "30° kesish burchagi", ru: "Угол заточки 30°"},
            {uz: "Qadoqda 10 dona", ru: "10 штук в упаковке"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-34',  price:"1000",
        name: {
            uz: "Reliable — almashtiriladigan tig‘lar",
            ru: "Reliable — сменные лезвия"
        },
        brand: 'Reliable',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_34.jpg",
        images: ["/images/polirovka/polirovka_34.jpg"],
        description: {
            uz: "Kesuvchi asboblar uchun yuqori uglerodli po‘latdan tayyorlangan almashtiriladigan tig‘lar to‘plami.",
            ru: "Комплект сменных лезвий из высокоуглеродистой стали для режущих инструментов."
        },
        size: "10 dona",
        features: [
            {uz: "Yuqori uglerodli po‘lat", ru: "Высокоуглеродистая сталь"},
            {uz: "O‘tkir kesish qirrasi", ru: "Острая режущая кромка"},
            {uz: "10 dona tig‘", ru: "10 лезвий в комплекте"},
            {uz: "Plyonka ishlari uchun mos", ru: "Подходит для работы с плёнками"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-35',  price:"1000",
        name: {
            uz: "KDS BA-15P — Extra Sharp almashtiriladigan tig‘lar",
            ru: "KDS BA-15P — сменные лезвия Extra Sharp"
        },
        brand: 'KDS',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_35.jpg",
        images: ["/images/polirovka/polirovka_35.jpg"],
        description: {
            uz: "KDS NT Cutter BA-15P uchun mo‘ljallangan o‘tkir almashtiriladigan tig‘lar to‘plami. PPF, vinil va boshqa plyonkalarni kesishda foydalaniladi.",
            ru: "Комплект острых сменных лезвий для KDS NT Cutter BA-15P. Предназначен для резки PPF, винила и других плёнок."
        },
        size: "10 dona",
        features: [
            {uz: "KDS BA-15P modeli", ru: "Модель KDS BA-15P"},
            {uz: "A30° kesish burchagi", ru: "Угол заточки A30°"},
            {uz: "Extra Sharp tig‘lar", ru: "Лезвия Extra Sharp"},
            {uz: "Qadoqda 10 dona", ru: "10 штук в упаковке"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-36',  price:"1000",
        name: {
            uz: "iCan Detail — O‘lchov metri 5 m",
            ru: "iCan Detail — Рулетка 5 м"
        },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_36.jpg",
        images: ["/images/polirovka/polirovka_36.jpg"],
        description: {
            uz: "Detailing va plyonka o‘rnatish ishlarida aniq o‘lchash uchun 5 metr uzunlikdagi, 16 mm kenglikdagi o‘lchov metri.",
            ru: "Рулетка длиной 5 метров и шириной ленты 16 мм для точных измерений при детейлинге и установке плёнок."
        },
        size: "5 m × 16 mm",
        features: [
            {uz: "5 metr uzunlik", ru: "Длина 5 метров"},
            {uz: "16 mm lenta kengligi", ru: "Ширина ленты 16 мм"},
            {uz: "Qulflash mexanizmi", ru: "Механизм фиксации"},
            {uz: "Mustahkam korpus", ru: "Прочный корпус"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-37',  price:"1000",
        name: {
            uz: "SDI K361 — 9 mm almashtiriladigan tig‘lar",
            ru: "SDI K361 — сменные лезвия 9 мм"
        },
        brand: 'SDI',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_37.jpg",
        images: ["/images/polirovka/polirovka_37.jpg"],
        description: {
            uz: "SDI K361 kesuvchi asbobi uchun 9 mm kenglikdagi almashtiriladigan tig‘lar to‘plami.",
            ru: "Комплект сменных лезвий шириной 9 мм для режущего инструмента SDI K361."
        },
        size: "9 mm / 10 dona",
        features: [
            {uz: "SDI K361 modeli", ru: "Модель SDI K361"},
            {uz: "9 mm kenglik", ru: "Ширина 9 мм"},
            {uz: "30° kesish burchagi", ru: "Угол заточки 30°"},
            {uz: "Qadoqda 10 dona", ru: "10 штук в упаковке"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-38',  price:"1000",
        name: {
            uz: "iCan Detail — Gazli gorelka",
            ru: "iCan Detail — Газовая горелка"
        },
        brand: 'iCan Detail',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_38.jpg",
        images: ["/images/polirovka/polirovka_38.jpg","/images/polirovka/polirovka_38_1.jpg"],
        description: {
            uz: "Detailing va PPF ishlari uchun mo‘ljallangan ixcham gazli gorelka. Olov quvvatini sozlash imkoniyatiga ega.",
            ru: "Компактная газовая горелка для детейлинга и работ с PPF. Предусмотрена регулировка мощности пламени."
        },
        size: "—",
        features: [
            {uz: "Olov quvvatini sozlash", ru: "Регулировка мощности пламени"},
            {uz: "Ixcham dizayn", ru: "Компактный дизайн"},
            {uz: "Ergonomik korpus", ru: "Эргономичный корпус"},
            {uz: "To‘rt xil rang", ru: "Четыре варианта цвета"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-polirovka-41',  price:"1000",
        name: {
            uz: "iCan Professional — Orbital polirovka mashinasi",
            ru: "iCan Professional — Орбитальная полировальная машинка"
        },
        brand: 'iCan Professional',
        category: 'polirovka',
        image: "/images/polirovka/polirovka_41.jpg",
        images: ["/images/polirovka/polirovka_41.jpg"],
        description: {
            uz: "Avtomobil kuzovini polirovka qilish uchun mo‘ljallangan orbital polirovka mashinasi. Ergonomik korpus va o‘zgaruvchan tezlik funksiyasiga ega.",
            ru: "Орбитальная полировальная машинка для обработки кузова автомобиля. Оснащена эргономичным корпусом и функцией регулировки скорости."
        },
        size: "—",
        features: [
            {uz: "Orbital harakat", ru: "Орбитальное движение"},
            {uz: "Tezlikni sozlash", ru: "Регулировка скорости"},
            {uz: "Ergonomik va yengil dizayn", ru: "Эргономичный и лёгкий дизайн"},
            {uz: "Yuqori quvvatli polirovka", ru: "Высокая мощность полировки"}
        ],
        featured: true,
        isNew: true
    },

    {
        id: 'ican-shotkalar-01',  price:"1000",
        name: {
            uz: "Avtomobil aromatizatori — Robot",
            ru: "Автомобильный ароматизатор — Робот"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_1.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_1.jpg"],
        description: {
            uz: "Avtomobil saloni uchun zamonaviy robot dizaynidagi aromatizator. Yoqimli hidni salon bo‘ylab tarqatishga mo‘ljallangan.",
            ru: "Автомобильный ароматизатор в современном дизайне робота. Предназначен для распространения приятного аромата в салоне."
        },
        size: "—",
        features: [
            { uz: "Uzoq muddatli xushbo‘y hid", ru: "Длительный приятный аромат" },
            { uz: "Zamonaviy dizayn", ru: "Современный дизайн" },
            { uz: "Avtomobil saloni uchun", ru: "Для автомобильного салона" },
            { uz: "Hidni bir tekis tarqatadi", ru: "Равномерно распространяет аромат" }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-shotkalar-05',  price:"1000",
        name: {
            uz: "Avto salon dezinfektori — Nano purkagich",
            ru: "Дезинфектор салона — Нано-распылитель"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_5.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_5.jpg"],
        description: {
            uz: "Avtomobil saloniga mo‘ljallangan simsiz nano purkagich. Suyuqlikni mayda tuman ko‘rinishida tarqatish uchun ishlatiladi.",
            ru: "Беспроводной нано-распылитель для автомобильного салона. Распыляет жидкость в виде мелкодисперсного тумана."
        },
        size: "—",
        features: [
            { uz: "Nano purkash texnologiyasi", ru: "Технология нано-распыления" },
            { uz: "Simsiz foydalanish", ru: "Беспроводное использование" },
            { uz: "Qulay foydalanish", ru: "Удобство использования" },
            { uz: "Avtomobil saloni uchun", ru: "Для автомобильного салона" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-06',  price:"1000",
        name: {
            uz: "Kuzovdagi botiqlarni chiqaruvchi vakuum pistolet",
            ru: "Вакуумный съёмник вмятин"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_6.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_6.jpg"],
        description: {
            uz: "Avtomobil kuzovidagi ayrim botiqlarni vakuum yordamida to‘g‘rilash uchun mo‘ljallangan maxsus moslama.",
            ru: "Специальное приспособление для устранения некоторых вмятин на кузове автомобиля с помощью вакуума."
        },
        size: "—",
        features: [
            { uz: "Kuchli vakuum tortish kuchi", ru: "Мощное вакуумное сцепление" },
            { uz: "Kuzov bilan ishlash uchun", ru: "Для работы с кузовом автомобиля" },
            { uz: "Ixcham va qulay", ru: "Компактный и удобный" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-11',  price:"1000",
        name: {
            uz: "3M Ikki tomonlama yopishqoq lenta",
            ru: "Двусторонняя клейкая лента 3M"
        },
        brand: '3M',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_11_1.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_11_1.jpg","/images/shotka_aksesuarlar/aksesuar_11.jpg"],
        description: {
            uz: "Avtomobil detallari va turli yuzalarni mahkamlash uchun ikki tomonlama yopishqoq lenta.",
            ru: "Двусторонняя клейкая лента для крепления автомобильных деталей и различных поверхностей."
        },
        size: "—",
        features: [
            { uz: "Ikki tomonlama yopishish", ru: "Двустороннее сцепление" },
            { uz: "Mustahkam mahkamlash", ru: "Надёжная фиксация" },
            { uz: "Avtomobil aksessuarlari uchun", ru: "Для автомобильных аксессуаров" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-12',  price:"1000",
        name: {
            uz: "Salon tozalash uchun detailing cho‘tkasi",
            ru: "Детейлинговая щётка для салона"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_12.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_12.jpg"],
        description: {
            uz: "Avtomobil salonidagi tor joylar, panellar va nozik yuzalarni tozalash uchun yumshoq tukli cho‘tka.",
            ru: "Щётка с мягкой щетиной для очистки труднодоступных мест, панелей и деликатных поверхностей салона."
        },
        size: "—",
        features: [
            { uz: "Yumshoq va zich tuklar", ru: "Мягкая и плотная щетина" },
            { uz: "Ergonomik tutqich", ru: "Эргономичная ручка" },
            { uz: "Nozik yuzalar uchun mos", ru: "Подходит для деликатных поверхностей" },
            { uz: "Salon detallarini tozalash", ru: "Очистка деталей салона" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-14',  price:"1000",
        name: {
            uz: "Salon tozalash cho‘tkasi — Himoya qopqoqli",
            ru: "Щётка для салона с защитным колпачком"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_14.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_14.jpg"],
        description: {
            uz: "Avtomobil saloni, panel va boshqa nozik qismlarni tozalash uchun yumshoq tukli cho‘tka. Himoya qopqog‘i bilan birga.",
            ru: "Щётка с мягкой щетиной для очистки салона, панелей и других деликатных деталей автомобиля. В комплекте защитный колпачок."
        },
        size: "—",
        features: [
            { uz: "Yumshoq va zich tuklar", ru: "Мягкая и плотная щетина" },
            { uz: "Himoya qopqog‘i", ru: "Защитный колпачок" },
            { uz: "Salon va panellar uchun", ru: "Для салона и панелей" },
            { uz: "Qulay tutqich", ru: "Удобная ручка" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-15',  price:"1000",
        name: {
            uz: "Ultrasonik avtomobil aroma diffuzori",
            ru: "Ультразвуковой автомобильный аромадиффузор"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_15.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_15.jpg"],
        description: {
            uz: "Avtomobil salonida yoqimli hid tarqatish uchun ultrasonik aroma diffuzori. Uch xil rejimda ishlash imkoniyatiga ega.",
            ru: "Ультразвуковой аромадиффузор для распространения приятного аромата в салоне автомобиля. Имеет три режима работы."
        },
        size: "—",
        features: [
            { uz: "Ultrasonik texnologiya", ru: "Ультразвуковая технология" },
            { uz: "3 ta ish rejimi", ru: "3 режима работы" },
            { uz: "Jim ishlash", ru: "Бесшумная работа" },
            { uz: "Avtomobil uchun mos", ru: "Подходит для автомобиля" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-17',  price:"1000",
        name: {
            uz: "Salon tozalash uchun yog‘och cho‘tkalar to‘plami",
            ru: "Набор деревянных щёток для салона"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_17.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_17.jpg"],
        description: {
            uz: "Avtomobil salonini tozalash uchun tabiiy ko‘rinishdagi yog‘och asosli cho‘tkalar to‘plami.",
            ru: "Набор щёток на деревянной основе для очистки автомобильного салона."
        },
        size: "To‘plam",
        features: [
            { uz: "Yog‘och asos", ru: "Деревянная основа" },
            { uz: "Zich tuklar", ru: "Плотная щетина" },
            { uz: "Salon tozalash uchun", ru: "Для очистки салона" },
            { uz: "Qulay foydalanish", ru: "Удобное использование" }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-18',  price:"1000",
        name: {
            uz: "Magnitli telefon ushlagich",
            ru: "Магнитный держатель для телефона"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_18.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_18.jpg"],
        description: {
            uz: "Smartfonni avtomobil salonida qulay joylashtirish uchun kuchli magnitli ushlagich. 360° aylanish imkoniyatiga ega.",
            ru: "Магнитный держатель для удобного размещения смартфона в автомобиле. Имеет возможность вращения на 360°."
        },
        size: "—",
        features: [
            { uz: "Kuchli magnit", ru: "Мощный магнит" },
            { uz: "360° aylanish imkoniyati", ru: "Возможность вращения на 360°" },
            { uz: "Alyuminiy qotishmali material", ru: "Материал из алюминиевого сплава" },
            { uz: "Smartfonlar bilan mos", ru: "Совместим со смартфонами" }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-shotkalar-19',  price:"1000",
        name: {
            uz: "Shina tozalash uchun cho‘tka",
            ru: "Щётка для очистки шин"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_19.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_19.jpg"],
        description: {
            uz: "Avtomobil shinalarini tozalash uchun mo‘ljallangan, qulay tutqichli va zich tukli cho‘tka.",
            ru: "Щётка с удобной ручкой и плотной щетиной для очистки автомобильных шин."
        },
        size: "—",
        features: [
            {uz: "Shina yuzasidagi kirlarni tozalaydi", ru: "Удаляет загрязнения с поверхности шин"},
            {uz: "Mustahkam va qulay tutqich", ru: "Прочная и удобная ручка"},
            {uz: "Avtomobil parvarishi uchun mos", ru: "Подходит для ухода за автомобилем"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-20',  price:"1000",
        name: {
            uz: "Disk yuvish uchun mikrofibrali cho‘tka",
            ru: "Микрофибровая щётка для мойки дисков"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_20.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_20.jpg"],
        description: {
            uz: "Avtomobil disklarini ehtiyotkorlik bilan tozalash uchun yumshoq mikrofibrali bosh qismiga ega cho‘tka.",
            ru: "Щётка с мягкой микрофибровой насадкой для бережной очистки автомобильных дисков."
        },
        size: "—",
        features: [
            {uz: "Disklarni ehtiyotkor tozalaydi", ru: "Бережно очищает диски"},
            {uz: "Yumshoq mikrofibrali qoplama", ru: "Мягкое микрофибровое покрытие"},
            {uz: "Qulay va mustahkam tutqich", ru: "Удобная и прочная ручка"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-22',  price:"1000",
        name: {
            uz: "Salon tozalash uchun yumaloq cho‘tka",
            ru: "Круглая щётка для чистки салона"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_22.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_22.jpg"],
        description: {
            uz: "Avtomobil saloni, o‘rindiqlar va boshqa ichki yuzalarni tozalash uchun yumshoq tukli ergonomik cho‘tka.",
            ru: "Эргономичная щётка с мягкой щетиной для очистки салона автомобиля, сидений и других внутренних поверхностей."
        },
        size: "—",
        features: [
            {uz: "Yumshoq va zich tuklar", ru: "Мягкая и густая щетина"},
            {uz: "Salon yuzalariga mos", ru: "Подходит для поверхностей салона"},
            {uz: "Qulay ergonomik tutqich", ru: "Удобная эргономичная ручка"},
            {uz: "Chang va kirni tozalashga yordam beradi", ru: "Помогает удалять пыль и загрязнения"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-23',  price:"1000",
        name: {
            uz: "Disk va shina yuvish cho‘tkasi",
            ru: "Щётка для мойки дисков и шин"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_23.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_23.jpg"],
        description: {
            uz: "Avtomobil disklari va shinalarini yuvish uchun uzun, egri shaklli tutqich va zich tuklarga ega cho‘tka.",
            ru: "Щётка с длинной изогнутой ручкой и плотной щетиной для мойки автомобильных дисков и шин."
        },
        size: "—",
        features: [
            {uz: "Disk va shinalarni tozalash uchun", ru: "Для очистки дисков и шин"},
            {uz: "Zich va mustahkam tuklar", ru: "Плотная и прочная щетина"},
            {uz: "Sirpanmaydigan tutqich", ru: "Нескользящая ручка"},
            {uz: "Yuvish va parvarishlash uchun qulay", ru: "Удобна для мойки и ухода"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-26',  price:"1000",
        name: {
            uz: "Ikki rangli disk tozalash cho‘tkasi",
            ru: "Двухцветная щётка для чистки дисков"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_26.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_26.jpg"],
        description: {
            uz: "Avtomobil disklarini tozalash uchun ikki xil rangdagi zich tuklarga ega maxsus cho‘tka.",
            ru: "Специальная щётка с плотной двухцветной щетиной для очистки автомобильных дисков."
        },
        size: "—",
        features: [
            {uz: "Disklarni tozalash uchun maxsus shakl", ru: "Специальная форма для очистки дисков"},
            {uz: "Ikki rangli zich tuklar", ru: "Плотная двухцветная щетина"},
            {uz: "Qulay tutqich", ru: "Удобная ручка"},
            {uz: "Yuvishdan keyin oson chayiladi", ru: "Легко промывается после использования"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-27',  price:"1000",
        name: {
            uz: "Uzun dastakli avtomobil tozalash cho‘tkasi",
            ru: "Щётка для автомобиля с длинной ручкой"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_27.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_27.jpg"],
        description: {
            uz: "Avtomobil kuzovi, oynalari va boshqa tashqi qismlarini tozalash uchun uzun dastakli cho‘tka.",
            ru: "Щётка с длинной ручкой для очистки кузова, стёкол и других внешних частей автомобиля."
        },
        size: "—",
        features: [
            {uz: "Uzun dastak — uzoq joylarga yetib borish", ru: "Длинная ручка — доступ к труднодоступным местам"},
            {uz: "Yumshoq va zich tuklar", ru: "Мягкая и густая щетина"},
            {uz: "Qulay ergonomik tutqich", ru: "Удобная эргономичная ручка"},
            {uz: "Avtomobil yuvish uchun mos", ru: "Подходит для мойки автомобиля"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-31',  price:"1000",
        name: {
            uz: "Salon uchun detailing cho‘tkasi",
            ru: "Детейлинговая щётка для салона"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_31.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_31.jpg"],
        description: {
            uz: "Avtomobil salonidagi panel, havo chiqarish teshiklari va nozik qismlarni tozalash uchun himoya qopqoqli cho‘tka.",
            ru: "Щётка с защитным колпачком для очистки панели, вентиляционных отверстий и деликатных элементов салона."
        },
        size: "—",
        features: [
            {uz: "Yumshoq va zich tuklar", ru: "Мягкая и густая щетина"},
            {uz: "Nozik qismlarni tozalash uchun", ru: "Для очистки деликатных элементов"},
            {uz: "Himoya qopqog‘i mavjud", ru: "В комплекте защитный колпачок"},
            {uz: "Qulay ergonomik shakl", ru: "Удобная эргономичная форма"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-35',  price:"1000",
        name: {
            uz: "Avtomobil uchun detailing cho‘tkasi",
            ru: "Детейлинговая щётка для автомобиля"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_35.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_35.jpg"],
        description: {
            uz: "Avtomobil kuzovi va turli yuzalarni tozalash uchun yumshoq tukli, qulay tutqichga ega detailing cho‘tkasi.",
            ru: "Детейлинговая щётка с мягкой щетиной и удобной ручкой для очистки кузова и различных поверхностей автомобиля."
        },
        size: "—",
        features: [
            {uz: "Yumshoq tuklar", ru: "Мягкая щетина"},
            {uz: "Avtomobil yuzalarini tozalash uchun", ru: "Для очистки автомобильных поверхностей"},
            {uz: "Qulay tutqich", ru: "Удобная ручка"},
            {uz: "Detailing ishlari uchun mos", ru: "Подходит для детейлинга"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-36',  price:"1000",
        name: {
            uz: "Arqonli avtomobil aksessuari",
            ru: "Автомобильный аксессуар с тросом"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_36.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_36.jpg"],
        description: {
            uz: "Qadoqlangan, g‘altakka o‘ralgan qora arqon va metall ilgakli avtomobil aksessuari. Aniq vazifasi mahsulot haqida qo‘shimcha ma’lumot asosida belgilanadi.",
            ru: "Автомобильный аксессуар в упаковке с чёрным тросом на катушке и металлическим крючком. Точное назначение следует уточнить по дополнительной информации о товаре."
        },
        size: "—",
        features: [
            {uz: "G‘altakka o‘ralgan arqon", ru: "Трос на катушке"},
            {uz: "Metall ilgakli", ru: "С металлическим крючком"},
            {uz: "Himoya qadoqda", ru: "В защитной упаковке"}
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-38',  price:"1000",
        name: {
            uz: "iCan Detail — Universal detailing cho‘tkasi",
            ru: "iCan Detail — Универсальная щётка для детейлинга"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_38.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_38.jpg"],
        description: {
            uz: "Avtomobil salonini va turli yuzalarni tozalash uchun mo‘ljallangan ergonomik detailing cho‘tkasi. Qalin va yumshoq tuklari kir va changni samarali tozalashga yordam beradi.",
            ru: "Эргономичная щётка для очистки салона автомобиля и различных поверхностей. Густая и мягкая щетина помогает эффективно удалять пыль и загрязнения."
        },
        size: "—",
        features: [
            {
                uz: "Qalin va yumshoq tozalash tuklari",
                ru: "Густая и мягкая чистящая щетина"
            },
            {
                uz: "Qulay ergonomik tutqich",
                ru: "Удобная эргономичная ручка"
            },
            {
                uz: "Avtomobil salonini tozalash uchun",
                ru: "Для очистки салона автомобиля"
            },
            {
                uz: "Turli detailing ishlariga mos",
                ru: "Подходит для различных детейлинг-работ"
            }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-40',  price:"1000",
        name: {
            uz: "iCan Detail — Raqamli havo kompressori",
            ru: "iCan Detail — Цифровой воздушный компрессор"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_40.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_40.jpg"],
        description: {
            uz: "Avtomobil shinalari va boshqa buyumlarni havo bilan to‘ldirish uchun mo‘ljallangan portativ elektr kompressor. Raqamli displey orqali bosimni kuzatish va boshqarish imkonini beradi.",
            ru: "Портативный электрический компрессор для накачивания автомобильных шин и других изделий. Позволяет контролировать и регулировать давление с помощью цифрового дисплея."
        },
        size: "—",
        features: [
            {
                uz: "Raqamli displey",
                ru: "Цифровой дисплей"
            },
            {
                uz: "Bosimni oshirish va kamaytirish boshqaruvi",
                ru: "Регулировка давления"
            },
            {
                uz: "Bir nechta ishlash rejimi",
                ru: "Несколько режимов работы"
            },
            {
                uz: "Favqulodda yoritish funksiyasi",
                ru: "Функция аварийного освещения"
            }
        ],
        featured: false,
        isNew: true
    },
    {
        id: 'ican-shotkalar-41',  price:"1000",
        name: {
            uz: "iCan Detail — Elektrik ko‘pik purkagich 2L",
            ru: "iCan Detail — Электрический пенный распылитель 2L"
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: "/images/shotka_aksesuarlar/aksesuar_41.jpg",
        images: ["/images/shotka_aksesuarlar/aksesuar_41.jpg"],
        description: {
            uz: "Avtomobil kuzoviga zich va qalin ko‘pik sepish uchun mo‘ljallangan 2 litrli akkumulyatorli elektr purkagich. Bir tugma orqali ishlaydi va keng burchakda purkash imkoniyatiga ega.",
            ru: "Аккумуляторный электрический распылитель объёмом 2 литра для нанесения густой пены на кузов автомобиля. Управляется одной кнопкой и обеспечивает распыление под широким углом."
        },
        size: "2 L",
        features: [
            {
                uz: "2 litr sig‘imli idish",
                ru: "Ёмкость 2 литра"
            },
            {
                uz: "Zaryadlanuvchi akkumulyator",
                ru: "Перезаряжаемый аккумулятор"
            },
            {
                uz: "Qalin va zich ko‘pik hosil qiladi",
                ru: "Образует густую и плотную пену"
            },
            {
                uz: "Bir tugma orqali boshqarish",
                ru: "Управление одной кнопкой"
            },
            {
                uz: "Keng burchakda purkash",
                ru: "Распыление под широким углом"
            }
        ],
        featured: true,
        isNew: true
    },
    {
        id: 'ican-shotkalar-42',  price:"1000",
        name: {
            uz: 'Drum Cap Adapter — kanistra adapteri',
            ru: 'Drum Cap Adapter — адаптер для канистры'
        },
        brand: 'iCan Detail',
        category: 'shotkalar',
        image: '/images/shotka_aksesuarlar/aksesuar_42.jpg',
        images: ['/images/shotka_aksesuarlar/aksesuar_42.jpg'],
        description: {
            uz: 'Katta hajmdagi kanistralardan suyuqlikni qulay quyish uchun mo‘ljallangan adapter.',
            ru: 'Адаптер для удобного розлива жидкости из канистр большого объёма.'
        },
        size: '—',
        features: [
            { uz: 'Katta kanistralar uchun', ru: 'Для больших канистр' },
            { uz: 'Qulay quyish mexanizmi', ru: 'Удобный механизм розлива' },
            { uz: 'Mahkam yopiladigan qopqoq', ru: 'Плотно закрывающаяся крышка' }
        ],
        featured: false,
        isNew: true
    },


    {
            id: 'ican-mikrofibra-1',  price:"1000",
            name: { uz: 'Premium Dryer mikrofibra sochiq — ko‘k', ru: 'Микрофибровое полотенце Premium Dryer — синее' },
            brand: 'iCan Detail',
            category: 'mikrofibra',
            image: '/images/microfiber_gubka/mikrofibra_1.jpg',
            images: ['/images/microfiber_gubka/mikrofibra_1.jpg'],
            description: { uz: 'Avtomobil kuzovini quritish uchun premium mikrofibra sochiq.', ru: 'Премиальное микрофибровое полотенце для сушки кузова автомобиля.' },
            size: '60 × 90 sm',
            features: [
                { uz: '600 GSM zichlik', ru: 'Плотность 600 GSM' },
                { uz: 'Yuqori suv shimish qobiliyati', ru: 'Высокая впитываемость' },
                { uz: 'Yumshoq va kuzov uchun xavfsiz', ru: 'Мягкое и безопасное для кузова' }
            ],
            featured: false,
            isNew: true
        },
    {
            id: 'ican-mikrofibra-2',  price:"1000",
            name: { uz: 'Wash Mitt — jigarrang', ru: 'Wash Mitt — коричневая' },
            brand: 'iCan Detail',
            category: 'mikrofibra',
            image: '/images/microfiber_gubka/mikrofibra_2.jpg',
            images: ['/images/microfiber_gubka/mikrofibra_2.jpg'],
            description: { uz: 'Avtomobil yuvish uchun yumshoq mikrofibra qo‘lqop.', ru: 'Мягкая микрофибровая рукавица для мойки автомобиля.' },
            size: '—',
            features: [
                { uz: 'Yumshoq mikrofibra tolalari', ru: 'Мягкие микрофибровые волокна' },
                { uz: 'Ko‘pikni yaxshi ushlaydi', ru: 'Хорошо удерживает пену' },
                { uz: 'Kuzovni ehtiyotkorlik bilan yuvadi', ru: 'Бережно очищает кузов' }
            ],
            featured: false,
            isNew: true
        },
    {
            id: 'ican-mikrofibra-3',  price:"1000",
            name: { uz: 'Premium Dryer mikrofibra sochiq — binafsha', ru: 'Микрофибровое полотенце Premium Dryer — фиолетовое' },
            brand: 'iCan Detail',
            category: 'mikrofibra',
            image: '/images/microfiber_gubka/mikrofibra_3.jpg',
            images: ['/images/microfiber_gubka/mikrofibra_3.jpg'],
            description: { uz: 'Ikki tomonlama mikrofibra texnologiyasiga ega quritish sochig‘i.', ru: 'Полотенце для сушки с двусторонней технологией микрофибры.' },
            size: '60 × 90 sm',
            features: [
                { uz: '1200 GSM zichlik', ru: 'Плотность 1200 GSM' },
                { uz: 'Ikki tomonlama Double Twist', ru: 'Двусторонняя технология Double Twist' },
                { uz: 'Yuqori suv shimish qobiliyati', ru: 'Высокая впитываемость' }
            ],
            featured: false,
            isNew: true
        },
    {
            id: 'ican-mikrofibra-4',  price:"1000",
            name: { uz: 'Wash Mitt — moviy', ru: 'Wash Mitt — бирюзовая' },
            brand: 'iCan Detail',
            category: 'mikrofibra',
            image: '/images/microfiber_gubka/mikrofibra_4.jpg',
            images: ['/images/microfiber_gubka/mikrofibra_4.jpg'],
            description: { uz: 'Avtomobil yuvish uchun yumshoq mikrofibra qo‘lqop.', ru: 'Мягкая микрофибровая рукавица для мойки автомобиля.' },
            size: '—',
            features: [
                { uz: 'Yumshoq mikrofibra material', ru: 'Мягкий микрофибровый материал' },
                { uz: 'Ko‘pikni yaxshi ushlaydi', ru: 'Хорошо удерживает пену' },
                { uz: 'Lak qoplamasiga ehtiyotkor', ru: 'Бережна к лакокрасочному покрытию' }
            ],
            featured: false,
            isNew: true
        },
    {
            id: 'ican-mikrofibra-5',  price:"1000",
            name: { uz: 'Wash Mitt — oq-ko‘k', ru: 'Wash Mitt — бело-синяя' },
            brand: 'iCan Detail',
            category: 'mikrofibra',
            image: '/images/microfiber_gubka/mikrofibra_5.jpg',
            images: ['/images/microfiber_gubka/mikrofibra_5.jpg'],
            description: { uz: 'Avtomobil kuzovini yuvish uchun mikrofibra qo‘lqop.', ru: 'Микрофибровая рукавица для мойки кузова автомобиля.' },
            size: '—',
            features: [
                { uz: 'Yumshoq mikrofibra tolalari', ru: 'Мягкие микрофибровые волокна' },
                { uz: 'Ko‘pik bilan yuvishga mos', ru: 'Подходит для мойки с пеной' },
                { uz: 'Kuzov uchun ehtiyotkor', ru: 'Бережна к кузову' }
            ],
            featured: false,
            isNew: true
        },
    {
            id: 'ican-mikrofibra-6',  price:"1000",
            name: { uz: 'Premium Dryer mikrofibra sochiq — qora', ru: 'Микрофибровое полотенце Premium Dryer — чёрное' },
            brand: 'iCan Detail',
            category: 'mikrofibra',
            image: '/images/microfiber_gubka/mikrofibra_6.jpg',
            images: ['/images/microfiber_gubka/mikrofibra_6.jpg'],
            description: { uz: 'Avtomobil kuzovini quritish uchun qora mikrofibra sochiq.', ru: 'Чёрное микрофибровое полотенце для сушки кузова автомобиля.' },
            size: '60 × 90 sm',
            features: [
                { uz: '600 GSM zichlik', ru: 'Плотность 600 GSM' },
                { uz: 'Yuqori suv shimish qobiliyati', ru: 'Высокая впитываемость' },
                { uz: 'Yumshoq va chidamli', ru: 'Мягкое и износостойкое' }
            ],
            featured: false,
            isNew: true
        },
    {
            id: 'ican-mikrofibra-7',  price:"1000",
            name: { uz: 'Wash Mitt — ko‘k', ru: 'Wash Mitt — синяя' },
            brand: 'iCan Detail',
            category: 'mikrofibra',
            image: '/images/microfiber_gubka/mikrofibra_7.jpg',
            images: ['/images/microfiber_gubka/mikrofibra_7.jpg'],
            description: { uz: 'Avtomobil yuvish uchun ko‘k rangli mikrofibra qo‘lqop.', ru: 'Синяя микрофибровая рукавица для мойки автомобиля.' },
            size: '—',
            features: [
                { uz: 'Yumshoq mikrofibra material', ru: 'Мягкий микрофибровый материал' },
                { uz: 'Ko‘pikni yaxshi ushlaydi', ru: 'Хорошо удерживает пену' },
                { uz: 'Kuzovga ehtiyotkor ta’sir', ru: 'Бережное воздействие на кузов' }
            ],
            featured: false,
            isNew: true
        },
    {
            id: 'ican-mikrofibra-8',  price:"1000",
            name: { uz: 'Mikrofibra tozalash aplikatori', ru: 'Микрофибровый аппликатор' },
            brand: 'iCan Detail',
            category: 'mikrofibra',
            image: '/images/microfiber_gubka/mikrofibra_8.jpg',
            images: ['/images/microfiber_gubka/mikrofibra_8.jpg'],
            description: { uz: 'Avtomobil yuzalarini tozalash uchun ikki tomonlama mikrofibra aplikatori.', ru: 'Двусторонний микрофибровый аппликатор для очистки автомобильных поверхностей.' },
            size: '—',
            features: [
                { uz: 'Ikki tomonlama dizayn', ru: 'Двусторонний дизайн' },
                { uz: 'Yumshoq mikrofibra tolalari', ru: 'Мягкие микрофибровые волокна' },
                { uz: 'Qulay ushlash uchun shakl', ru: 'Удобная форма для захвата' }
            ],
            featured: false,
            isNew: true
        },
    {
            id: 'ican-mikrofibra-9',  price:"1000",
            name: { uz: 'Mikrofibra salfetka — oq', ru: 'Микрофибровая салфетка — белая' },
            brand: 'iCan Detail',
            category: 'mikrofibra',
            image: '/images/microfiber_gubka/mikrofibra_9.jpg',
            images: ['/images/microfiber_gubka/mikrofibra_9.jpg'],
            description: { uz: 'Avtomobil yuzalarini artish va parvarishlash uchun yumshoq salfetka.', ru: 'Мягкая салфетка для протирки и ухода за автомобильными поверхностями.' },
            size: '—',
            features: [
                { uz: 'Yumshoq material', ru: 'Мягкий материал' },
                { uz: 'Yuzalarni artish uchun mos', ru: 'Подходит для протирки поверхностей' },
                { uz: 'Qayta foydalanish mumkin', ru: 'Многоразовое использование' }
            ],
            featured: false,
            isNew: true
        },
    {
            id: 'ican-mikrofibra-10',  price:"1000",
            name: { uz: 'Mikrofibra yuvish gubkasi — ko‘k', ru: 'Микрофибровая губка для мойки — синяя' },
            brand: 'iCan Detail',
            category: 'mikrofibra',
            image: '/images/microfiber_gubka/mikrofibra_10.jpg',
            images: ['/images/microfiber_gubka/mikrofibra_10.jpg'],
            description: { uz: 'Avtomobil yuvish uchun yumshoq mikrofibra gubka.', ru: 'Мягкая микрофибровая губка для мойки автомобиля.' },
            size: '—',
            features: [
                { uz: 'Yumshoq va zich material', ru: 'Мягкий и плотный материал' },
                { uz: 'Ko‘pikni yaxshi ushlaydi', ru: 'Хорошо удерживает пену' },
                { uz: 'Kuzovni yuvish uchun qulay', ru: 'Удобна для мойки кузова' }
            ],
            featured: false,
            isNew: true
        },
    {
                id: 'ican-mikrofibra-11',  price:"1000",
                name: {
                    uz: 'Glass Towel — Oyna sochiq',
                    ru: 'Glass Towel — Салфетка для стекол'
                },
                brand: 'iCan Detail',
                category: 'mikrofibra',
                image: '/images/microfiber_gubka/mikrofibra_11.jpg',
                images: ['/images/microfiber_gubka/mikrofibra_11.jpg'],
                description: {
                    uz: 'Avtomobil oynalari va shisha yuzalarni tozalash uchun mikrofiber sochiq. Iz va dog‘ qoldirmaydi.',
                    ru: 'Микрофибровое полотенце для очистки автомобильных стекол и стеклянных поверхностей. Не оставляет разводов и следов.'
                },
                size: '40 × 40 cm, 300 GSM',
                features: [
                    { uz: 'Oynani mukammal tozalaydi', ru: 'Идеально очищает стекло' },
                    { uz: 'Iz va dog‘ qoldirmaydi', ru: 'Не оставляет разводов и пятен' },
                    { uz: 'Yumshoq va xavfsiz mato', ru: 'Мягкая и безопасная ткань' }
                ],
                featured: false,
                isNew: true
            },
    {
                    id: 'ican-mikrofibra-12',  price:"1000",
                    name: {
                        uz: 'Tire Shine Applicator — Shina gubkasi',
                        ru: 'Tire Shine Applicator — Аппликатор для шин'
                    },
                    brand: 'iCan Detail',
                    category: 'mikrofibra',
                    image: '/images/microfiber_gubka/mikrofibra_12.jpg',
                    images: ['/images/microfiber_gubka/mikrofibra_12.jpg'],
                    description: {
                        uz: 'Shinalarga parvarish vositalarini bir tekis surtish uchun maxsus gubkali aplikator.',
                        ru: 'Специальный аппликатор с губкой для равномерного нанесения средств по уходу за шинами.'
                    },
                    size: '—',
                    features: [
                        { uz: 'Bir tekis surtish imkoniyati', ru: 'Равномерное нанесение' },
                        { uz: 'Tomchilash va ifloslanishni kamaytiradi', ru: 'Уменьшает потеки и загрязнения' },
                        { uz: 'Qayta foydalanish mumkin', ru: 'Многоразовое использование' }
                    ],
                    featured: false,
                    isNew: true
                },
    {
                    id: 'ican-mikrofibra-13',  price:"1000",
                    name: {
                        uz: 'Fleece Towel — Mikrofiber sochiq',
                        ru: 'Fleece Towel — Микрофибровое полотенце'
                    },
                    brand: 'iCan Detail',
                    category: 'mikrofibra',
                    image: '/images/microfiber_gubka/mikrofibra_13.jpg',
                    images: ['/images/microfiber_gubka/mikrofibra_13.jpg'],
                    description: {
                        uz: 'Yuqori shimuvchanlikka ega, avtomobilni quritish va parvarishlash uchun yumshoq mikrofiber sochiq.',
                        ru: 'Мягкое микрофибровое полотенце с высокой впитываемостью для сушки и ухода за автомобилем.'
                    },
                    size: '40 × 60 cm, 500 GSM',
                    features: [
                        { uz: 'Yuqori namlik shimuvchanligi', ru: 'Высокая впитываемость' },
                        { uz: 'Tez va yumshoq quritish', ru: 'Быстрая и бережная сушка' },
                        { uz: 'Yuvish va qayta ishlatish mumkin', ru: 'Можно стирать и использовать повторно' }
                    ],
                    featured: false,
                    isNew: true
                },
    {
                    id: 'ican-mikrofibra-14',  price:"1000",
                    name: {
                        uz: 'Tire Shine Applicator — Shina aplikatori',
                        ru: 'Tire Shine Applicator — Аппликатор для шин'
                    },
                    brand: 'iCan Detail',
                    category: 'mikrofibra',
                    image: '/images/microfiber_gubka/mikrofibra_14.jpg',
                    images: ['/images/microfiber_gubka/mikrofibra_14.jpg'],
                    description: {
                        uz: 'Shinalarga maxsus parvarish vositalarini bir tekis surtish uchun ergonomik tutqichli gubkali aplikator.',
                        ru: 'Аппликатор с эргономичной ручкой и губкой для равномерного нанесения средств по уходу за шинами.'
                    },
                    size: '—',
                    features: [
                        { uz: 'Bir tekis surtish', ru: 'Равномерное нанесение' },
                        { uz: 'Yuqori zichlikdagi gubka', ru: 'Плотная губка' },
                        { uz: 'Qayta foydalanish mumkin', ru: 'Многоразовое использование' }
                    ],
                    featured: false,
                    isNew: true
                },

    {
        id: 'ican-mikrofibra-15',  price:"1000",
        name: {
            uz: 'DryFlex Mikrofibra Rulon',
            ru: 'Рулонная микрофибра DryFlex'
        },
        brand: 'iCan Detail',
        category: 'mikrofibra',
        image: '/images/microfiber_gubka/mikrofibra_15.jpg',
        images: ['/images/microfiber_gubka/mikrofibra_15.jpg'],
        description: {
            uz: 'Avtomobil kuzovi, oyna, salon va boshqa yuzalarni tozalash uchun mo‘ljallangan yuqori sifatli DryFlex mikrofibra mato ruloni. Yuqori shimuvchanlikka ega, tuk qoldirmaydi va yuzalarni tirnamaydi.',
            ru: 'Высококачественная рулонная микрофибра DryFlex для очистки кузова автомобиля, стекол, салона и других поверхностей. Обладает высокой впитываемостью, не оставляет ворса и не царапает поверхности.'
        },
        size: '30×30 cm',
        features: [
            {
                uz: 'Yuqori namlik shimish qobiliyati',
                ru: 'Высокая впитываемость'
            },
            {
                uz: 'Tuk qoldirmaydi va yuzani tirnamaydi',
                ru: 'Не оставляет ворса и не царапает поверхности'
            },
            {
                uz: 'Mustahkam va qayta foydalanish mumkin',
                ru: 'Прочная и многоразовая'
            },
            {
                uz: 'Ko‘p maqsadli tozalash uchun mos',
                ru: 'Подходит для различных видов очистки'
            },
            {
                uz: 'Yumshoq va sifatli mikrofibra material',
                ru: 'Мягкий и качественный материал из микрофибры'
            },
            {
                uz: 'Zichligi: 200 gsm',
                ru: 'Плотность: 200 gsm'
            }
        ],
        featured: false,
        isNew: true
    },
    {
                    id: 'ican-mikrofibra-17',  price:"1000",
                    name: {
                        uz: 'Applicator Gubka',
                        ru: 'Губка-аппликатор'
                    },
                    brand: 'iCan Detail',
                    category: 'mikrofibra',
                    image: '/images/microfiber_gubka/mikrofibra_17.jpg',
                    images: ['/images/microfiber_gubka/mikrofibra_17.jpg'],
                    description: {
                        uz: 'Plenka, kuzov va keramika ishlari uchun vaks, sealant va boshqa parvarish vositalarini qulay surtishga mo‘ljallangan profil shaklidagi gubka.',
                        ru: 'Профилированная губка для удобного нанесения воска, силанта и других составов при работе с пленкой, кузовом и керамикой.'
                    },
                    size: '—',
                    features: [
                        { uz: 'Yumshoq va xavfsiz material', ru: 'Мягкий и безопасный материал' },
                        { uz: 'Ergonomik ushlash qulayligi', ru: 'Эргономичная форма для удобного захвата' },
                        { uz: 'Notekis joylarga ham qulay yetadi', ru: 'Удобно достает до труднодоступных участков' }
                    ],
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
