import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { ColorBar, CropMarks, RegistrationMark } from "@/components/brand/marks";
import { PressSheet } from "@/components/motion/press-sheet";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { heroImages } from "@/lib/media";

const frameClass =
  "group relative h-full min-h-0 w-full overflow-hidden rounded-2xl bg-mist ring-1 ring-ink/10 shadow-xl shadow-ink/12 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-teal/15";

const photoClass =
  "size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none";

function stagger(ms: number): CSSProperties {
  return { "--stagger-delay": `${ms}ms` } as CSSProperties;
}

export function Hero({ dict }: { dict: Dictionary["hero"] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="press-grid absolute inset-0 text-brand-teal/[0.045] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      <div
        aria-hidden="true"
        className="halftone absolute inset-0 text-brand-teal/10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      {/* Soft ambient ink glows for depth */}
      <div
        aria-hidden="true"
        className="pulse-soft pointer-events-none absolute -top-24 start-1/4 size-96 rounded-full bg-brand-teal/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pulse-soft pointer-events-none absolute top-1/3 end-10 size-80 rounded-full bg-brand-coral/15 blur-3xl"
        style={{ animationDelay: "2s" }}
      />

      <div className="container-page relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:py-24">
        <div>
          <p
            style={stagger(0)}
            className="hero-stagger inline-flex items-center gap-2 rounded-full border border-border/90 bg-card/90 px-4 py-2 text-sm font-semibold shadow-sm shadow-ink/5 backdrop-blur-sm"
          >
            <RegistrationMark className="spin-slow size-4 text-brand-teal-mid" />
            {dict.eyebrow}
          </p>
          <h1
            id="hero-title"
            style={stagger(90)}
            className="hero-stagger mt-6 text-4xl leading-[1.1] font-extrabold sm:text-6xl xl:text-7xl ltr:tracking-tight rtl:leading-[1.35]"
          >
            {dict.title}{" "}
            {/* Highlighter that follows each wrapped line of the text. */}
            <span className="box-decoration-clone bg-[linear-gradient(transparent_72%,color-mix(in_srgb,var(--brand-coral)_55%,transparent)_72%,color-mix(in_srgb,var(--brand-coral)_55%,transparent)_92%,transparent_92%)] text-brand-teal-mid">
              {dict.titleAccent}
            </span>
          </h1>
          <p
            style={stagger(180)}
            className="hero-stagger mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            {dict.description}
          </p>
          <div style={stagger(260)} className="hero-stagger mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="xl"
              className="group sheen-surface shadow-lg shadow-brand-teal/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-teal/30"
            >
              <a href="#quote">
                {dict.primaryCta}
                <ArrowRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                />
              </a>
            </Button>
            <Button
              asChild
              size="xl"
              variant="outline"
              className="group bg-card/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-teal-mid/40 hover:bg-mist"
            >
              <a href="#products">
                {dict.secondaryCta}
                <ArrowDown
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
            </Button>
          </div>
          <ul style={stagger(340)} className="hero-stagger mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {dict.highlights.map((highlight) => (
              <li
                key={highlight}
                className="group flex items-center gap-2 text-sm font-medium text-foreground/90"
              >
                <span className="grid size-5 place-items-center rounded-full bg-brand-blush transition-transform duration-300 group-hover:scale-110">
                  <Check aria-hidden="true" className="size-3.5 text-brand-teal" />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-mosaic-enter relative mx-auto w-full max-w-xl">
          <CropMarks className="text-brand-teal/55" />
          <PressSheet>
            <div className="grid aspect-[6/6] grid-cols-2 grid-rows-2 gap-3.5 sm:aspect-[7/6]">
              <div className={`drift row-span-2 ${frameClass}`}>
                <Image
                  {...heroImages.bags}
                  alt={dict.bagsPhoto}
                  loading="eager"
                  fetchPriority="high"
                  className={photoClass}
                />
              </div>
              <div className={`drift-reverse ${frameClass}`}>
                <Image
                  {...heroImages.printer}
                  alt={dict.printerPhoto}
                  loading="eager"
                  className={photoClass}
                />
              </div>
              <div className={`drift ${frameClass}`} style={{ animationDelay: "1.2s" }}>
                <Image
                  {...heroImages.foil}
                  alt={dict.foilPhoto}
                  loading="eager"
                  className={photoClass}
                />
              </div>
            </div>
          </PressSheet>

          {/* Decorative press ink swatch pill */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 end-4 flex items-center gap-1.5 rounded-full border border-border/80 bg-card/90 px-3 py-2 shadow-lg shadow-ink/10 backdrop-blur-md"
          >
            <span className="size-2.5 rounded-full bg-brand-teal" />
            <span className="size-2.5 rounded-full bg-brand-teal-mid" />
            <span className="size-2.5 rounded-full bg-brand-coral" />
            <span className="size-2.5 rounded-full bg-ink" />
          </div>

          <RegistrationMark className="spin-slow absolute -top-8 left-1/2 size-6 -translate-x-1/2 text-ink/60" />
        </div>
      </div>
      <ColorBar />
    </section>
  );
}
