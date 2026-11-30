import { MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/brand/icons";
import { BrandMark, RegistrationMark } from "@/components/brand/marks";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { instagramChatUrl, mapUrl } from "@/lib/site";

export function Cta({ dict, address }: { dict: Dictionary["cta"]; address: string }) {
  return (
    <section aria-labelledby="cta-title" className="pb-20 lg:pb-28">
      <div className="container-page">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl bg-brand-teal px-6 py-14 text-center text-white shadow-2xl shadow-brand-teal/25 sm:px-12 lg:py-20">
            <div aria-hidden="true" className="halftone absolute inset-0 text-white/10" />
            <div
              aria-hidden="true"
              className="pulse-soft pointer-events-none absolute -top-20 -start-16 size-72 rounded-full bg-brand-coral/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pulse-soft pointer-events-none absolute -bottom-24 -end-16 size-80 rounded-full bg-brand-teal-mid/45 blur-3xl"
              style={{ animationDelay: "1.5s" }}
            />

            <RegistrationMark className="spin-slow absolute start-5 top-5 size-8 text-brand-coral" />
            <RegistrationMark className="spin-slow absolute end-5 bottom-5 size-8 text-brand-coral" />

            <div className="relative flex flex-col items-center">
              <BrandMark className="drift h-16 text-white drop-shadow-md" />
              <h2 id="cta-title" className="mt-6 text-3xl font-extrabold sm:text-5xl rtl:leading-snug">
                {dict.title}
              </h2>
              <p className="mt-4 max-w-xl text-lg text-white/85">{dict.description}</p>
              <p className="mt-5 flex max-w-xl items-start justify-center gap-2 text-lg font-semibold">
                <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-coral" />
                <span>{address}</span>
              </p>
              <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <Button
                  asChild
                  size="xl"
                  className="sheen-surface h-auto min-h-12 bg-white py-3 whitespace-normal text-brand-teal shadow-lg shadow-ink/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-xl"
                >
                  <a href={instagramChatUrl} target="_blank" rel="noopener noreferrer">
                    <InstagramIcon />
                    {dict.button}
                  </a>
                </Button>
                <Button
                  asChild
                  size="xl"
                  variant="outline"
                  className="border-white/50 bg-transparent text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/15 hover:text-white"
                >
                  <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin aria-hidden="true" />
                    {dict.map}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
