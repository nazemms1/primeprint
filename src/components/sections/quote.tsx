import { ColorBar, CropMarks } from "@/components/brand/marks";
import { Reveal } from "@/components/motion/reveal";
import { QuoteForm } from "@/components/quote/quote-form";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";
import { SectionHeading } from "./section-heading";

export function Quote({ dict }: { dict: Dictionary }) {
  const products = Object.entries(dict.products.items).map(([id, product]) => ({
    id,
    name: product.name,
  }));

  return (
    <section
      id="quote"
      aria-labelledby="quote-title"
      className="relative overflow-hidden border-y bg-mist py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="press-grid pointer-events-none absolute inset-0 text-brand-teal/[0.04]"
      />
      <div
        aria-hidden="true"
        className="halftone pointer-events-none absolute inset-0 text-brand-teal/[0.05]"
      />
      <div className="container-page relative grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <SectionHeading
            id="quote-title"
            eyebrow={dict.quote.eyebrow}
            title={dict.quote.title}
            description={dict.quote.description}
          />
          <Reveal delay={120}>
            <ol className="mt-8 hidden space-y-4 lg:block">
              {dict.process.steps.slice(0, 3).map((step, index) => (
                <li key={step.title} className="group flex items-center gap-3 font-medium">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-card text-sm font-bold shadow-2xs transition-all duration-300 group-hover:scale-105 group-hover:border-brand-teal-mid group-hover:bg-brand-teal group-hover:text-white">
                    {index + 1}
                  </span>
                  <span className="transition-colors group-hover:text-brand-teal">
                    {step.title}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal delay={150} variant="scale" className="group relative min-w-0">
          <CropMarks className="group-focus-within:text-brand-teal-mid" />
          <div className="overflow-hidden rounded-2xl border border-border/90 bg-card shadow-xl shadow-ink/5 transition-all duration-300 group-focus-within:border-brand-teal-mid/40 group-focus-within:shadow-2xl group-focus-within:shadow-brand-teal/10">
            <ColorBar className="h-1.5" />
            <div className="p-5 sm:p-8">
              <QuoteForm
                labels={dict.quote}
                products={products}
                contact={{ whatsapp: site.whatsapp, instagram: site.instagram }}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
