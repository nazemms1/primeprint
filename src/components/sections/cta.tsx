import { InstagramIcon } from "@/components/brand/icons";
import { RegistrationMark } from "@/components/brand/marks";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { instagramChatUrl } from "@/lib/site";

export function Cta({ dict }: { dict: Dictionary["cta"] }) {
  return (
    <section aria-labelledby="cta-title" className="pb-20 lg:pb-28">
      <div className="container-page">
        <div className="reveal relative overflow-hidden rounded-3xl bg-brand-yellow px-6 py-14 text-center sm:px-12 lg:py-20">
          <div aria-hidden="true" className="halftone absolute inset-0 text-ink/10" />
          <RegistrationMark className="absolute start-5 top-5 size-8 text-ink/50" />
          <RegistrationMark className="absolute end-5 bottom-5 size-8 text-ink/50" />
          <div className="relative">
            <h2 id="cta-title" className="text-3xl font-extrabold sm:text-5xl rtl:leading-snug">
              {dict.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg">{dict.description}</p>
            <Button asChild size="xl" className="mt-8 h-auto min-h-12 bg-ink py-3 whitespace-normal text-white hover:bg-ink/85">
              <a href={instagramChatUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon />
                {dict.button}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
