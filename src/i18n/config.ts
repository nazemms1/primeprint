export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ar";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

/** Saved choice first, then the browser's preferred language, then Arabic. */
export function matchLocale(
  saved: string | undefined,
  acceptLanguage: string | null,
): Locale {
  if (saved && isLocale(saved)) return saved;

  const preferred = (acceptLanguage ?? "")
    .split(",")
    .map((entry) => {
      const [tag, ...params] = entry.trim().split(";");
      const quality = params.find((param) => param.trim().startsWith("q="));
      return {
        language: tag.split("-")[0].toLowerCase(),
        quality: quality ? Number(quality.trim().slice(2)) : 1,
      };
    })
    .filter((entry) => entry.quality > 0)
    .sort((a, b) => b.quality - a.quality)
    .find((entry) => isLocale(entry.language));

  return (preferred?.language as Locale | undefined) ?? defaultLocale;
}
