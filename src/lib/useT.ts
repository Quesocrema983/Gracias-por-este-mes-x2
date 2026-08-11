"use client";

import { useGame } from "@/lib/store";
import { translations, type Lang } from "@/lib/i18n/translations";

export function useT() {
  const lang = useGame((s) => s.lang) as Lang;
  const dict = translations[lang] ?? translations.es;
  return (key: string): string => dict[key] ?? translations.es[key] ?? key;
}
