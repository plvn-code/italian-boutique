/**
 * Store facts — from Instagram @italian_boutique2 («Italian boutique», 190K followers, 11 300 posts).
 * Bio: «Магазин жіночого одягу · 🔻Одяг преміум класу 🏆 · 🔻Кращі фабрики Італії 🇮🇹 · 🔻Доставка по всьому світу📦 ·
 * 🔻Передоплата 200 гривень💰 · 🔻Повернення немає❌». No phone or address published → orders in Direct.
 * Highlights: куртки, костюми, спідниці, джинси, кофти, штани, відгуки. Reels have no captions (no prices).
 */
export type Chat = "whatsapp" | "telegram" | "direct" | "viber";

export const site = {
  name: "Italian Boutique",
  full: "Italian Boutique",
  /** typographic wordmark (header, footer, about); set `logo` to a CSS-mask PNG in /public/brand to use a traced logo */
  logoText: "Italian Boutique",
  logo: "" as string,
  /** first = default language (no URL prefix) */
  langs: ["ua"] as const,
  country: "UA" as "KZ" | "UA",
  currency: "₴",
  phone: "" as string,
  phoneHref: "" as string,
  phone2: "" as string,
  /** the channel orders and questions go to */
  chat: "direct" as Chat,
  whatsapp: "" as string,
  telegram: "" as string,
  instagram: "italian_boutique2",
  city: { ru: "Україна" },
  address: { ru: "" } as { ru: string; kz?: string },
  hours: { ru: "" } as { ru: string; kz?: string },
  mapUrl: "" as string,
  /** sizes UI: «Подберите мне» always; «По моим меркам» only for brands that sew to measure */
  measure: false,
  /** offer «Подберите мне» in the size picker (clothes); false for gadgets — no sizes → no picker */
  sizeHelp: true,
  /** what a «size» is for this store (Размер / Объём памяти / …) and the filter facet (Ткань / Серия / Материал) */
  sizeWord: { ru: "Розмір" } as { ru: string; kz?: string },
  facetWord: { ru: "Тип" } as { ru: string; kz?: string },
  /** «вещь/вещи/вещей» (clothes) or «товар/товара/товаров» */
  unit: "thing" as "thing" | "item",
  showSizeGuide: false,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3072",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const directUrl = `https://ig.me/m/${site.instagram}`;
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "";
export const telegramUrl = site.telegram ? `https://t.me/${site.telegram}` : "";
export const viberUrl = site.phoneHref ? `viber://chat?number=${encodeURIComponent(site.phoneHref.replace("tel:", ""))}` : "";

/** the main chat link; WhatsApp can carry a prefilled text, the others open the chat (the text is copied first) */
export const chatUrl = site.chat === "whatsapp" ? whatsappUrl : site.chat === "telegram" ? telegramUrl : site.chat === "viber" ? viberUrl : directUrl;
export const chatName = site.chat === "whatsapp" ? "WhatsApp" : site.chat === "telegram" ? "Telegram" : site.chat === "viber" ? "Viber" : "Direct";
export const chatPrefill = site.chat === "whatsapp";
export const chatLink = (text: string) => (chatPrefill ? `${whatsappUrl}?text=${encodeURIComponent(text)}` : chatUrl);
