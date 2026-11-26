import { BrandMark } from "@/components/brand/marks";
import { Button } from "@/components/ui/button";
import { getDirection, getOtherLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LanguageSwitch } from "./language-switch";
import { MobileMenu } from "./mobile-menu";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { nav, brand } = dict;
  const links = [
    { href: "#products", label: nav.products },
    { href: "#process", label: nav.process },
    { href: "#finishes", label: nav.finishes },
    { href: "#faq", label: nav.faq },
    { href: "#contact", label: nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
      <div className="container-page flex h-18 items-center justify-between gap-3">
        <a href="#top" aria-label={`${brand.name} - ${nav.home}`} className="flex min-w-0 items-center gap-2.5">
          <BrandMark className="shrink-0 max-[359px]:h-7" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-heading text-lg font-bold text-brand-teal max-[359px]:text-[0.95rem]">{brand.name}</span>
            {/* Too long to sit beside the buttons on narrow phones. */}
            <span className="truncate text-xs text-muted-foreground max-[429px]:hidden">{brand.tagline}</span>
          </span>
        </a>

        <nav aria-label={nav.primary} className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-mist hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitch
            target={getOtherLocale(locale)}
            label={nav.otherLanguage}
            description={nav.otherLanguageLabel}
          />
          <Button asChild className="hidden h-11 rounded-full px-5 md:inline-flex">
            <a href="#quote">{nav.quote}</a>
          </Button>
          <MobileMenu
            side={getDirection(locale) === "rtl" ? "left" : "right"}
            labels={{ open: nav.openMenu, close: nav.closeMenu, title: nav.menuTitle }}
            links={links}
            cta={{ href: "#quote", label: nav.quote }}
          />
        </div>
      </div>
    </header>
  );
}
