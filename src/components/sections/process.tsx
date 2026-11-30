import { FileCheck2, MessageSquareText, PackageCheck, PenTool, Printer } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SectionHeading } from "./section-heading";

const stages = [
  { Icon: MessageSquareText, color: "bg-brand-teal text-white shadow-brand-teal/20" },
  { Icon: PenTool, color: "bg-brand-coral text-ink shadow-brand-coral/25" },
  { Icon: FileCheck2, color: "bg-brand-teal-mid text-white shadow-brand-teal-mid/20" },
  { Icon: Printer, color: "bg-brand-coral text-ink shadow-brand-coral/25" },
  { Icon: PackageCheck, color: "bg-brand-teal text-white shadow-brand-teal/20" },
];

export function Process({ dict }: { dict: Dictionary["process"] }) {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative overflow-hidden border-y bg-mist py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="halftone pointer-events-none absolute inset-0 text-brand-teal/[0.06]"
      />
      <div className="container-page relative">
        <SectionHeading
          id="process-title"
          eyebrow={dict.eyebrow}
          title={dict.title}
          description={dict.description}
        />
        <ol className="mt-14 grid lg:grid-cols-5 lg:gap-5">
          {dict.steps.map((step, index) => {
            const { Icon, color } = stages[index % stages.length];
            const isLast = index === dict.steps.length - 1;
            return (
              <li
                key={step.title}
                className="group relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:pb-0"
              >
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="press-track-h absolute start-7 top-14 bottom-0 border-s-2 border-dashed border-brand-teal/25 lg:start-14 lg:-end-5 lg:top-7 lg:bottom-auto lg:h-0.5 lg:border-s-0"
                  />
                )}
                <Reveal delay={index * 90} className="flex gap-5 lg:flex-col">
                  <span
                    className={`relative grid size-14 shrink-0 place-items-center rounded-2xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-xl ${color}`}
                  >
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <div className="min-w-0">
                    <p
                      aria-hidden="true"
                      className="font-heading text-sm font-bold text-muted-foreground transition-colors group-hover:text-brand-teal-mid"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 text-lg font-bold transition-colors group-hover:text-brand-teal">
                      {step.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
