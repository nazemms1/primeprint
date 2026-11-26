import { CropMarks } from "@/components/brand/marks";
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
    <section id="quote" aria-labelledby="quote-title" className="border-y bg-mist py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <SectionHeading
            id="quote-title"
            eyebrow={dict.quote.eyebrow}
            title={dict.quote.title}
            description={dict.quote.description}
          />
          <ol className="mt-8 hidden space-y-4 lg:block">
            {dict.process.steps.slice(0, 3).map((step, index) => (
              <li key={step.title} className="flex items-center gap-3 font-medium">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border bg-card text-sm font-bold">
                  {index + 1}
                </span>
                {step.title}
              </li>
            ))}
          </ol>
        </div>

        <div className="relative min-w-0">
          <CropMarks />
          <div className="rounded-xl border bg-card p-5 shadow-xl shadow-ink/5 sm:p-8">
            <QuoteForm
              labels={dict.quote}
              products={products}
              contact={{ whatsapp: site.whatsapp, instagram: site.instagram }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
