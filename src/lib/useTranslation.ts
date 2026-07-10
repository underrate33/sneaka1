"use client";

import { useLocaleStore } from "@/store/localeStore";
import { translations, TranslationKey } from "./translations";

export function useTranslation() {
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const t = (key: TranslationKey) => translations[locale][key];
  return { t, locale, setLocale };
}
