import tour2 from "../assets/machines/tour2.webp";
import archer5 from "../assets/machines/archer5.webp";
import archer from "../assets/machines/archer.webp";
import archer2 from "../assets/machines/archer2.webp";
import hrk from "../assets/machines/hrk.webp";
import luma from "../assets/machines/luma.webp";
import elva from "../assets/machines/elva.webp";
import tidal from "../assets/machines/tidal.webp";

// Prices from the client's site, checked on 29.12.2026. Order: from the cheapest up.
export const machines = [
  { img: tour2, name: "Mast Tour 2 Pro WQP-079 + RCA", price: 4856, alt: "Фіолетова машинка Mast Tour 2 Pro та змінний модуль RCA" },
  { img: archer5, name: "Mast Archer 5 Star Wireless WQP-010-20", price: 4999, old: 5570, alt: "Чорно-золотиста бездротова машинка Mast Archer 5 Star із круглим екраном" },
  { img: archer, name: "Mast Archer Wireless WQP-010", price: 4999, old: 10569, alt: "Синьо-чорна бездротова машинка Mast Archer із круглим екраном" },
  { img: archer2, name: "Mast Archer 2 Wireless WQP-050", price: 5300, old: 14499, alt: "Чорна бездротова машинка Mast Archer 2 з бірюзовим кільцем" },
  { img: hrk, name: "HRK H26 MO", price: 6999, alt: "Чорна машинка HRK H26 зі шкалою регулювання" },
  { img: luma, name: "Mast Faviamo Luma WQP-125", price: 8955, alt: "Рожева машинка Mast Faviamo Luma із золотистим декором" },
  { img: elva, name: "Mast Faviamo Elva WQP-136", price: 13200, alt: "Рожева машинка Mast Faviamo Elva з екраном-серцем і змінним акумулятором" },
  { img: tidal, name: "Flux Max Tidal 4.0+2 PowerBolts II", price: 58499.6, alt: "Бірюзова машинка Flux Max Tidal і другий акумулятор PowerBolt II" },
];
export const uah = (n: number) => {
  const [i, f] = (Number.isInteger(n) ? String(n) : n.toFixed(2)).split(".");
  return `${i.replace(/\B(?=(\d{3})+$)/g, "\u00a0")}${f ? `,${f}` : ""}\u00a0грн`;
};

export const crafts = [
  { id: "tatu", name: "Тату", items: ["Машинки", "Картриджі та голки", "Фарби", "Блоки живлення", "Анестезія", "Антисептика та догляд", "Витратні матеріали"] },
  { id: "permanent", name: "Перманентний макіяж", items: ["Машинки", "Картриджі та голки", "Пігменти", "Витратні матеріали"] },
  { id: "brovy", name: "Брови та вії", items: ["Товари для брів та вій", "Косметика Klever Beauty"] },
  { id: "pirsynh", name: "Пірсинг", items: ["Пірсинг та прикраси"] },
];
export const brands = ["FK Irons / Microbeau", "Mast", "Cheyenne", "Kwadron", "Bishop", "EZ", "AVA", "Bronc", "World Famous", "Eternal", "Dynamic", "Intenze", "Klever Beauty", "Strila", "MO"];
