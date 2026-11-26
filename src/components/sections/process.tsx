import { FileCheck2, MessageSquareText, PackageCheck, PenTool, Printer } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SectionHeading } from "./section-heading";

const stages = [
  { Icon: MessageSquareText, color: "bg-brand-teal text-white" },
  { Icon: PenTool, color: "bg-brand-coral text-ink" },
  { Icon: FileCheck2, color: "bg-brand-teal-mid text-white" },
  { Icon: Printer, color: "bg-brand-coral text-ink" },
  { Icon: PackageCheck, color: "bg-brand-teal text-white" },
];

export function Process({ dict }: { dict: Dictionary["process"] }) {
  return (
    <section id="process" aria-labelledby="process-title" className="border-y bg-mist py-20 lg:py-28">
      <div className="container-page">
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
              <li key={step.title} className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:pb-0">
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute start-7 top-14 bottom-0 border-s-2 border-dashed border-ink/20 lg:start-14 lg:-end-5 lg:top-7 lg:bottom-auto lg:border-s-0 lg:border-t-2"
                  />
                )}
                <span className={`relative grid size-14 shrink-0 place-items-center rounded-2xl ${color}`}>
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <div className="min-w-0">
                  <p aria-hidden="true" className="font-heading text-sm font-bold text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
