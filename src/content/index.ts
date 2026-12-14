import { site } from "@/config/site";
import { de } from "./de";
import { en } from "./en";

export type Locale = (typeof site.locales)[number];

const dictionaries = { de, en };

export function getDictionary(locale: Locale = site.defaultLocale) {
  return dictionaries[locale];
}

/** Address of the home page in each language. */
export const homePath: Record<Locale, string> = { de: "/", en: "/en" };
