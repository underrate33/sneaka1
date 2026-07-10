"use client";

import { useTranslation } from "@/lib/useTranslation";
import { TranslationKey } from "@/lib/translations";

export default function T({ k }: { k: TranslationKey }) {
  const { t } = useTranslation();
  return <>{t(k)}</>;
}
