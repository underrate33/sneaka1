"use client";

import { useEffect } from "react";
import { useLocaleStore } from "@/store/localeStore";

export default function LocaleSync() {
  const locale = useLocaleStore((s) => s.locale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
}
