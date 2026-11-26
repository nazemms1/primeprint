"use client";

import { Languages } from "lucide-react";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";

/**
 * A full page load on purpose: the document's language and direction change.
 * The choice is remembered for the next visit.
 */
export function LanguageSwitch({
  target,
  label,
  description,
}: {
  target: Locale;
  label: string;
  description: string;
}) {
  return (
    <a
      href={`/${target}`}
      hrefLang={target}
      title={description}
      onClick={(event) => {
        document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
        event.currentTarget.href = `/${target}${window.location.hash}`;
      }}
      className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border bg-card px-3.5 text-sm font-semibold transition-colors outline-none hover:bg-sand focus-visible:ring-3 focus-visible:ring-ring"
    >
      <Languages aria-hidden="true" className="size-4 max-[359px]:hidden" />
      <span lang={target}>{label}</span>
    </a>
  );
}
