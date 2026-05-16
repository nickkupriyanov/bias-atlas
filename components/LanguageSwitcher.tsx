"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  getAlternateLocale,
  localizedPath,
  type Dictionary,
  type Locale,
} from "@/lib/i18n";

export function LanguageSwitcher({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const alternateLocale = getAlternateLocale(locale);
  const pathname = usePathname();
  const pathWithoutLocale = pathname.replace(/^\/(en|ru)(?=\/|$)/, "") || "/";

  return (
    <Link
      href={localizedPath(alternateLocale, pathWithoutLocale)}
      aria-label={dictionary.language.switchAria}
      className="rounded-full border border-line bg-surface px-3 py-2 text-sm font-semibold text-ink transition-colors hover:border-atlas-blue"
    >
      <span className="sr-only">{dictionary.language.label}: </span>
      {dictionary.language.switchTo}
    </Link>
  );
}
