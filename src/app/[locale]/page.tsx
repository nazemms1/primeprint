import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PressTicker } from "@/components/motion/press-ticker";
import { QuoteProvider } from "@/components/quote/quote-context";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { Finishes } from "@/components/sections/finishes";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Products } from "@/components/sections/products";
import { Quote } from "@/components/sections/quote";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { instagramUrl, site } from "@/lib/site";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: dict.brand.name,
    slogan: dict.brand.tagline,
    description: dict.meta.description,
    url: `${site.url}/${locale}`,
    image: `${site.url}/og.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address[locale],
      addressCountry: "SY",
    },
    sameAs: [instagramUrl],
  };

  return (
    <QuoteProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(business).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
      >
        {dict.nav.skipToContent}
      </a>
      <span id="top" />
      <Header locale={locale} dict={dict} />
      <main id="main">
        <Hero dict={dict.hero} />
        <PressTicker
          items={[
            ...Object.values(dict.products.items).map((item) => item.name),
            ...dict.finishes.items.map((item) => item.name),
          ]}
        />
        <Products dict={dict.products} />
        <Process dict={dict.process} />
        <Finishes dict={dict.finishes} />
        <Quote dict={dict} />
        <Faq dict={dict.faq} />
        <Cta dict={dict.cta} address={site.address[locale]} />
      </main>
      <Footer locale={locale} dict={dict} />
    </QuoteProvider>
  );
}
