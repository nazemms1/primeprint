import type { Metadata } from "next";
import { BrandMark } from "@/components/brand/marks";
import { locales, getDirection } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | الصفحة غير موجودة · Page not found",
};

/** Unmatched addresses have no known language, so both are offered. */
export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={`${fontVariables} antialiased`}>
      <body className="grid place-items-center p-6 text-center">
        <main className="flex flex-col items-center gap-8">
          <BrandMark className="size-16" />
          <p className="font-heading text-7xl font-extrabold">404</p>
          {locales.map((locale) => {
            const { notFound } = getDictionary(locale);
            return (
              <section key={locale} lang={locale} dir={getDirection(locale)}>
                <h1 className="text-2xl font-bold">{notFound.title}</h1>
                <a href={`/${locale}`} className="mt-2 inline-block py-2 font-semibold text-primary underline">
                  {notFound.action}
                </a>
              </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
