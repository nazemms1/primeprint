import { Reveal } from "@/components/motion/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SectionHeading } from "./section-heading";

export function Faq({ dict }: { dict: Dictionary["faq"] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <SectionHeading id="faq-title" eyebrow={dict.eyebrow} title={dict.title} />
        <Reveal delay={100} className="min-w-0">
          <Accordion
            type="single"
            collapsible
            className="min-w-0 rounded-2xl border border-border/80 bg-card px-5 shadow-xs sm:px-7"
          >
            {dict.items.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger className="items-center gap-4 py-5 text-base font-semibold transition-colors hover:text-brand-teal hover:no-underline data-[state=open]:text-brand-teal sm:text-lg">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
