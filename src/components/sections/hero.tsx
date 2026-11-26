import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { HeroArt } from "@/components/art/hero-art";
import { ColorBar, RegistrationMark } from "@/components/brand/marks";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Hero({ dict }: { dict: Dictionary["hero"] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="halftone absolute inset-0 text-ink/[0.07] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-semibold">
            <RegistrationMark className="size-4 text-primary" />
            {dict.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-4xl leading-[1.1] font-extrabold sm:text-6xl xl:text-7xl ltr:tracking-tight rtl:leading-[1.35]"
          >
            {dict.title}{" "}
            {/* Highlighter that follows each wrapped line of the text. */}
            <span className="box-decoration-clone bg-[linear-gradient(transparent_72%,color-mix(in_srgb,var(--brand-yellow)_70%,transparent)_72%,color-mix(in_srgb,var(--brand-yellow)_70%,transparent)_92%,transparent_92%)] text-primary">
              {dict.titleAccent}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {dict.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="xl">
              <a href="#quote">
                {dict.primaryCta}
                <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
              </a>
            </Button>
            <Button asChild size="xl" variant="outline">
              <a href="#products">
                {dict.secondaryCta}
                <ArrowDown aria-hidden="true" />
              </a>
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {dict.highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2 text-sm font-medium">
                <span className="grid size-5 place-items-center rounded-full bg-brand-cyan/20">
                  <Check aria-hidden="true" className="size-3.5" />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-xl">
          <HeroArt label={dict.visualLabel} />
        </div>
      </div>
      <ColorBar />
    </section>
  );
}
