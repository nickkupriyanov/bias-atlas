import enDictionary from "@/dictionaries/en.json";
import ruDictionary from "@/dictionaries/ru.json";

export const locales = ["en", "ru"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

const dictionaries = {
  en: enDictionary,
  ru: ruDictionary,
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function hasLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function localizedPath(locale: Locale, path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalizedPath === "/" ? "" : normalizedPath}`;
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "en" ? "ru" : "en";
}
