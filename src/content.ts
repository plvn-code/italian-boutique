import type { Content } from "@/lib/content-types";

/**
 * ITALIAN BOUTIQUE — copy (Ukrainian only; texts sit in the primary `ru` slot).
 * Facts only from Instagram @italian_boutique2 bio: магазин жіночого одягу, одяг преміум класу, кращі фабрики Італії,
 * доставка по всьому світу, передоплата 200 гривень, повернення немає. No address/phone → Direct. Reels without captions.
 */
const U = (ru: string) => ({ ru });

export const C: Content = {
  meta: {
    title: U("Italian Boutique — жіночий одяг преміум-класу з Італії"),
    description: U("Italian Boutique — жіночий одяг преміум-класу від кращих фабрик Італії: пуховики, куртки з хутром, светри, кардигани й трикотажні костюми. Доставка по всьому світу, передоплата 200 грн."),
    og: U("Italian Boutique — кращі фабрики Італії"),
  },
  h1: U("Italian Boutique — жіночий одяг преміум-класу з Італії"),
  notes: [U("Кращі фабрики Італії"), U("Доставка по всьому світу"), U("Передоплата — лише 200 грн")],
  nav: [
    { href: "/catalog?c=new", label: U("Новинки") },
    { href: "/catalog?c=outer", label: U("Пуховики") },
    { href: "/catalog?c=knit", label: U("Светри") },
  ],
  searchHint: U("Пуховик, светр, кардиган…"),
  hero: [
    { frames: ["DgZtpztojuT_0", "DgMqtXrIAHK_0", "DgSNqCPI-0t_0"], kicker: U("Зимова колекція"), title: U("Пуховики та куртки"), href: "/catalog?c=outer", cta: U("Обрати") },
    { frames: ["DgZ3aanolWo_0", "DgaHdMKoJRT_0", "DgXdVPrIxaw_0"], kicker: U("Італійський трикотаж"), title: U("Светри та джемпери"), href: "/catalog?c=knit", cta: U("Дивитися") },
  ],
  home: {
    fresh: { eyebrow: U("Щойно приміряли"), title: U("Новинки"), link: U("Усі новинки") },
    cats: { eyebrow: U("Каталог"), title: U("Обрати категорію") },
    edit: {
      imgs: ["DgKy2wso6lm_0", "DgIiU7wI_e-_0"],
      alt: U("Куртка з хутряною обробкою"),
      eyebrow: U("Хутро — головний акцент"),
      title: U("Куртки з хутром"),
      lead: U("Об'ємні хутряні коміри, опушки й вставки — пуховики та куртки, в яких тепло й красиво навіть у найхолоднішу зиму."),
      href: "/catalog?c=outer",
      cta: U("Пуховики та куртки"),
    },
    rail2: { cat: "knit", label: U("Светри та костюми") },
    statement: {
      eyebrow: U("Italian Boutique"),
      title: U("Одяг преміум-класу від кращих фабрик Італії"),
      sub: U("Доставка по всьому світу · передоплата 200 грн"),
      row: [U("Пуховики"), U("Куртки"), U("Светри"), U("Кардигани"), U("Костюми")],
    },
    reels: {
      title: U("Приміряємо для вас"),
      items: [
        { src: "/video/DgZtpztojuT.mp4", poster: "DgZtpztojuT_0", slug: "puhovyk-hutro-oversize", name: U("Пуховик з хутром") },
        { src: "/video/DgZ3aanolWo.mp4", poster: "DgZ3aanolWo_0", slug: "svetr-polo-romby", name: U("Светр-поло з ромбами") },
        { src: "/video/DgKy2wso6lm.mp4", poster: "DgKy2wso6lm_0", slug: "kurtka-hutro-poyas", name: U("Куртка з хутром") },
        { src: "/video/DgXlOF8ogYM.mp4", poster: "DgXlOF8ogYM_0", slug: "kardygan-pryntovanyi", name: U("Кардиган з принтом") },
      ],
    },
    shop: {
      img: "DgZt35joSNT_0",
      alt: U("Примірка в Italian Boutique"),
      eyebrow: U("Як ми працюємо"),
      title: U("Замовлення в Direct"),
      facts: [
        { dt: U("Доставка"), dd: U("По всьому світу") },
        { dt: U("Передоплата"), dd: U("200 гривень") },
        { dt: U("Повернення"), dd: U("Повернення немає — допоможемо з розміром заздалегідь") },
      ],
      link: { href: "/info/how-to-order", label: U("Як замовити") },
    },
  },
  footer: {
    ctaEyebrow: U("Особиста консультація"),
    ctaTitle: U("Підберемо розмір і образ"),
    ctaText: U("Напишіть нам у Direct свої параметри — підкажемо розмір, ціну та наявність."),
    tag: U("Доставка по всьому світу"),
    sign: "Premium · Made in Italy",
    copy: "Italian Boutique",
  },
  catalogEyebrow: "Italian Boutique",
  pdp: {
    perks: [U("Кращі фабрики Італії"), U("Доставка по всьому світу"), U("Передоплата 200 грн")],
    delivery: U("Відправляємо по Україні та по всьому світу. Для відправки — передоплата 200 грн, деталі оплати узгодимо в Direct."),
    fitTitle: U("Розмір і повернення"),
    fit: U("Повернення немає, тому перед замовленням детально підкажемо розмір і посадку. Напишіть свій зріст і звичний розмір."),
    video: U("Дивитися примірку в Instagram"),
    noSizes: U("Ціну та наявні розміри підкажемо в Direct."),
  },
  bag: {
    emptyText: U("Почніть з новинок або пуховиків."),
    emptyLinks: [
      { href: "/catalog?c=new", label: U("Новинки") },
      { href: "/catalog?c=outer", label: U("Пуховики та куртки") },
    ],
    note: U("Ціну, наявність і розмір підтвердимо в Direct. Передоплата — 200 грн."),
  },
  checkout: {
    namePh: U("Олена"),
    cityPh: U("Київ"),
    phonePrefix: "+380 ",
    shipNote: U("По Україні та по всьому світу. Передоплата — 200 грн."),
    pickupNote: U(""),
    commentHint: U("Зріст, звичний розмір, побажання — необов'язково"),
    commentPh: U("Зріст 168, зазвичай ношу S…"),
    payNote: U("Онлайн-оплати на сайті немає: підтвердимо ціну й наявність у Direct. Передоплата 200 грн, повернення немає."),
    direct: U("Надішліть замовлення нам у Direct — текст уже скопійовано, просто вставте його в чат. Ми підтвердимо ціну, наявність і розмір."),
    steps: [U("Підтвердимо ціну, наявність і розмір"), U("Передоплата 200 грн"), U("Відправимо замовлення")],
  },
  delivery: [
    { id: "ua", label: U("Доставка по Україні"), hint: U("Відділення або адреса"), place: U("Відділення № 1") },
    { id: "world", label: U("Доставка за кордон"), hint: U("Країна та адреса"), place: U("Polska, Warszawa, ul. Marszałkowska 10") },
  ],
  contacts: [
    { id: "instagram", label: U("Instagram") },
    { id: "telegram", label: U("Telegram") },
    { id: "viber", label: U("Viber") },
    { id: "phone", label: U("Дзвінок") },
  ],
  empty: U("Спробуйте інший запит. Шукаєте конкретну річ — надішліть скрін у Direct."),
  about: {
    hero: "DgZt35joSNT_0",
    sub: U("Одяг преміум-класу · Італія"),
    eyebrow: "Italian Boutique",
    title: U("Кращі фабрики Італії — у вашому гардеробі"),
    text: U("Italian Boutique — магазин жіночого одягу преміум-класу. Обираємо речі на кращих фабриках Італії: пуховики й куртки з хутром, светри, кардигани, трикотажні костюми, джинси та спідниці. Кожну новинку приміряємо й показуємо вживу. Відправляємо по всьому світу — для замовлення достатньо передоплати 200 гривень."),
    facts: [
      { h: U("Італія"), p: U("Одяг від кращих італійських фабрик.") },
      { h: U("Преміум"), p: U("Одяг преміум-класу.") },
      { h: U("По всьому світу"), p: U("Доставка в будь-яку країну.") },
      { h: U("200 грн"), p: U("Передоплата для відправки.") },
    ],
    mosaic: ["DgXlOF8ogYM_0", "DgIiU7wI_e-_0", "DgKh8EWIGGt_0", "DgXdmrmIDmv_0", "DgaHdMKoJRT_0", "DgMqtXrIAHK_0"],
    description: U("Italian Boutique — жіночий одяг преміум-класу від кращих фабрик Італії. Доставка по всьому світу, передоплата 200 грн."),
  },
  info: {
    "how-to-order": {
      title: U("Як замовити"),
      lead: U("Замовлення приймаємо в Direct."),
      blocks: [
        { h: U("Оберіть річ"), p: [U("Додайте модель у кошик і оберіть колір. Розмір — «Підберіть мені», якщо сумніваєтесь.")] },
        { h: U("Надішліть замовлення"), p: [U("Оформіть кошик — текст замовлення скопіюється, і ви надішлете його нам у Direct.")] },
        { h: U("Підтвердження"), p: [U("Підтвердимо ціну, наявність і розмір. Для відправки — передоплата 200 грн.")] },
      ],
    },
    delivery: {
      title: U("Доставка і оплата"),
      lead: U("Доставляємо по всьому світу."),
      blocks: [
        { h: U("Доставка"), p: [U("Відправляємо по Україні та за кордон. Службу й вартість узгодимо в Direct.")] },
        { h: U("Передоплата"), p: [U("Передоплата — 200 гривень.")] },
        { h: U("Повернення"), p: [U("Повернення немає. Тому перед покупкою детально консультуємо щодо розміру й посадки.")] },
      ],
    },
    contacts: {
      title: U("Контакти"),
      lead: U("Italian Boutique — жіночий одяг преміум-класу."),
      blocks: [
        { h: U("Instagram"), p: [U("@italian_boutique2 — замовлення та питання в Direct.")] },
        { h: U("Доставка"), p: [U("По всьому світу.")] },
      ],
    },
  },
};
