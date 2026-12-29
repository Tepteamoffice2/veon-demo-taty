// The 11 points of the network. Source: the client's shop list, checked on 29.12.2026.
export type Slot = { days: number[]; open: string; close: string }; // days: 0 = Monday … 6 = Sunday
export interface Shop {
  id: string;
  city: string;
  street: string;
  hint?: string;
  phone: string;
  slots: Slot[];
  label: string[]; // full name in the bundle circle, by lines
  short: string[]; // name for small circles
  pickup?: boolean;
}

const days = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const slot = (from: number, to: number, open: string, close: string): Slot => ({ days: days(from, to), open, close });

export const shops: Shop[] = [
  { id: "sofiivska", city: "Київ", street: "вул. Софіївська, 8", phone: "+38 (093) 414-67-67", slots: [slot(0, 6, "10:00", "19:00")], label: ["Київ,", "Софіївська"], short: ["Київ,", "Софіїв."] },
  { id: "vasylkivska", city: "Київ", street: "вул. Велика Васильківська, 66", phone: "+38 (093) 567-02-88", slots: [slot(0, 6, "09:30", "19:00")], label: ["Київ, В.", "Васильківська"], short: ["Київ,", "Васильк."] },
  { id: "shcherbakivskoho", city: "Київ", street: "вул. Данила Щербаківського, 37", hint: "Пункт самовивозу", phone: "+38 (063) 411-67-67", slots: [slot(0, 6, "09:00", "19:00")], label: ["Київ, Щерба-", "ківського"], short: ["Київ,", "Щербак."], pickup: true },
  { id: "lviv", city: "Львів", street: "вул. Джерельна, 51", phone: "+38 (093) 411-67-67", slots: [slot(0, 5, "10:00", "19:00"), slot(6, 6, "10:00", "18:00")], label: ["Львів"], short: ["Львів"] },
  { id: "odesa", city: "Одеса", street: "вул. Пастера, 60", hint: "Вхід до арки", phone: "+38 (063) 414-67-67", slots: [slot(0, 6, "10:00", "19:00")], label: ["Одеса"], short: ["Одеса"] },
  { id: "vinnytsia", city: "Вінниця", street: "вул. Кропивницького, 7", phone: "+38 (093) 415-67-67", slots: [slot(0, 4, "10:00", "19:00"), slot(5, 5, "10:00", "18:00")], label: ["Вінниця"], short: ["Вінниця"] },
  { id: "kryvyi-rih", city: "Кривий Ріг", street: "вул. Вільної Ічкерії, 17", phone: "+38 (073) 412-67-67", slots: [slot(0, 4, "10:00", "18:00"), slot(5, 5, "10:00", "17:00")], label: ["Кривий", "Ріг"], short: ["Кривий", "Ріг"] },
  { id: "khmelnytskyi", city: "Хмельницький", street: "вул. Свободи, 20/3", phone: "+38 (073) 415-67-67", slots: [slot(0, 4, "10:00", "19:00"), slot(5, 5, "10:00", "18:00")], label: ["Хмельницький"], short: ["Хмельн."] },
  { id: "ternopil", city: "Тернопіль", street: "вул. Старий Ринок, 1", phone: "+38 (096) 415-67-67", slots: [slot(0, 4, "10:00", "19:00"), slot(5, 5, "10:00", "18:00")], label: ["Тернопіль"], short: ["Терноп."] },
  { id: "rivne", city: "Рівне", street: "вул. Олександра Борисенка, 2", hint: "Вхід із двору", phone: "+38 (097) 789-45-98", slots: [slot(0, 4, "08:30", "18:00"), slot(5, 5, "10:00", "16:00")], label: ["Рівне"], short: ["Рівне"] },
  { id: "cherkasy", city: "Черкаси", street: "бул. Шевченка, 274", hint: "ТРЦ Pioneer, 2 поверх", phone: "+38 (093) 558-66-70", slots: [slot(0, 5, "10:00", "19:00"), slot(6, 6, "10:00", "18:00")], label: ["Черкаси"], short: ["Черкаси"] },
];

export const contacts = {
  phones: ["+38 (063) 411-67-67", "+38 (098) 450-71-98"],
  email: "info@taty.com.ua",
  telegram: "https://t.me/ttk_ua",
  viber: "viber://chat?number=380634116767",
  hours: "Щодня 09:30–19:00",
};

export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/ttk_ua/" },
  { name: "Facebook", url: "https://www.facebook.com/ttkukraine" },
  { name: "TikTok", url: "https://www.tiktok.com/@ttk_ua" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UC_LAH4-o-dKtCvGyebS2amQ" },
];

const DAY = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];
export const FUTURE = "Розділ у розробці";
export const tel = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;
export const nbPhone = (phone: string) => phone.replace(/ /g, "\u00a0");
export const mapUrl = (s: Shop) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Татушечка, ${s.city}, ${s.street}`)}`;
export const hoursText = (s: Shop) =>
  s.slots.map(({ days: d, open, close }) => `${d.length > 1 ? `${DAY[d[0]]}–${DAY[d[d.length - 1]]}` : DAY[d[0]]}\u00a0${open}–${close}`).join(", ");
/** Seven values Monday … Sunday; an empty string means the client has not published hours for that day. */
export const week = (s: Shop) => DAY.map((_, i) => { const f = s.slots.find((x) => x.days.includes(i)); return f ? `${f.open}–${f.close}` : ""; });
