import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((locale) => [locale, `${site.url}/${locale}`]),
  );
  return locales.map((locale) => ({
    url: `${site.url}/${locale}`,
    alternates: { languages },
  }));
}
