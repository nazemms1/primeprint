import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/brand/icons";
import { BrandMark, ColorBar } from "@/components/brand/marks";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { instagramUrl, mapUrl, site } from "@/lib/site";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { footer, nav, brand } = dict;
  // The site is static, so this is the year of the last deployment.
  const year = new Date().getFullYear();
  const address = site.address[locale];

  const contacts = [
    {
      href: instagramUrl,
      label: footer.instagram,
      value: `@${site.instagram}`,
      Icon: InstagramIcon,
    },
    site.whatsapp && {
      href: `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`,
      label: footer.whatsapp,
      value: site.whatsapp,
      Icon: MessageCircle,
    },
    site.phone && {
      href: `tel:${site.phone.replace(/\s/g, "")}`,
      label: footer.phone,
      value: site.phone,
      Icon: Phone,
    },
    site.email && {
      href: `mailto:${site.email}`,
      label: footer.email,
      value: site.email,
      Icon: Mail,
    },
  ].filter((contact) => !!contact);

  return (
    <footer id="contact" className="border-t bg-card">
      <ColorBar />
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.3fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <span className="font-heading text-xl font-bold">{brand.name}</span>
          </div>
          <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
            {footer.description}
          </p>
        </div>

        <nav aria-label={footer.explore}>
          <h2 className="mb-3 text-base font-bold">{footer.explore}</h2>
          <ul>
            {[
              { href: "#products", label: nav.products },
              { href: "#process", label: nav.process },
              { href: "#finishes", label: nav.finishes },
              { href: "#quote", label: nav.quote },
              { href: "#faq", label: nav.faq },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block py-1.5 text-muted-foreground transition-all duration-200 hover:translate-x-1 hover:text-foreground rtl:hover:-translate-x-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 text-base font-bold">{footer.contact}</h2>
          <ul className="space-y-2">
            {contacts.map(({ href, label, value, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex min-h-11 items-center gap-3"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist transition-all duration-200 group-hover:scale-105 group-hover:bg-brand-blush group-hover:text-brand-teal">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted-foreground">{label}</span>
                    <bdi dir="ltr" className="block font-medium break-all">
                      {value}
                    </bdi>
                  </span>
                </a>
              </li>
            ))}
            {address && (
              <li>
                <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="group flex min-h-11 items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist transition-all duration-200 group-hover:scale-105 group-hover:bg-brand-blush group-hover:text-brand-teal">
                    <MapPin aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted-foreground">{footer.address}</span>
                    <span className="block font-medium">{address}</span>
                  </span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-5 text-sm text-muted-foreground">
          <p>
            © {year} {brand.name}. {footer.rights}
          </p>
          <a
            href="#top"
            className="group inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <ArrowUp
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5"
            />
            {footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
