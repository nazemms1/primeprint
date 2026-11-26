import { MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/brand/icons";
import { BrandMark, RegistrationMark } from "@/components/brand/marks";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { instagramChatUrl, mapUrl } from "@/lib/site";

export function Cta({ dict, address }: { dict: Dictionary["cta"]; address: string }) {
  return (
    <section aria-labelledby="cta-title" className="pb-20 lg:pb-28">
      <div className="container-page">
        <div className="reveal relative overflow-hidden rounded-3xl bg-brand-teal px-6 py-14 text-center text-white sm:px-12 lg:py-20">
          <div aria-hidden="true" className="halftone absolute inset-0 text-white/10" />
          <RegistrationMark className="absolute start-5 top-5 size-8 text-brand-coral" />
          <RegistrationMark className="absolute end-5 bottom-5 size-8 text-brand-coral" />
          <div className="relative flex flex-col items-center">
            <BrandMark className="h-16 text-white" />
            <h2 id="cta-title" className="mt-6 text-3xl font-extrabold sm:text-5xl rtl:leading-snug">
              {dict.title}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/85">{dict.description}</p>
            <p className="mt-5 flex max-w-xl items-start justify-center gap-2 text-lg font-semibold">
              <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-coral" />
              <span>{address}</span>
            </p>
            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Button asChild size="xl" className="h-auto min-h-12 bg-white py-3 whitespace-normal text-brand-teal hover:bg-white/90">
                <a href={instagramChatUrl} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                  {dict.button}
                </a>
              </Button>
              <Button asChild size="xl" variant="outline" className="border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white">
                <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin aria-hidden="true" />
                  {dict.map}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
