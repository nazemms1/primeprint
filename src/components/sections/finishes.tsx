import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SectionHeading } from "./section-heading";

/** One swatch per finish, in the same order as the dictionary entries. */
const swatches: ReactNode[] = [
  // Lamination: matte beside gloss
  <div key="lamination" className="grid size-full grid-cols-2">
    <span className="bg-brand-magenta/75" />
    <span className="bg-[linear-gradient(115deg,var(--brand-magenta)_35%,white_48%,var(--brand-magenta)_62%)]" />
  </div>,
  // Foil
  <div
    key="foil"
    className="size-full bg-[linear-gradient(120deg,#8a6a1f,#f6e3a1_28%,#b8902f_46%,#fff3c4_62%,#a67c25_80%,#e9cf7e)]"
  />,
  // Spot UV
  <div key="spot-uv" className="grid size-full place-items-center bg-brand-cyan/80">
    <span className="size-20 rounded-full bg-[radial-gradient(circle_at_30%_25%,white,var(--brand-cyan)_45%,#006c96)] shadow-lg" />
  </div>,
  // Embossing
  <div key="emboss" className="grid size-full place-items-center bg-[#ece7db]">
    <span className="size-20 rounded-2xl bg-[#ece7db] shadow-[6px_6px_12px_#c9c3b4,-6px_-6px_12px_#ffffff]" />
  </div>,
  // Die cutting
  <div key="die-cut" className="grid size-full place-items-center bg-brand-yellow">
    <span className="size-20 rounded-full rounded-ee-none border-2 border-dashed border-ink bg-card" />
  </div>,
  // Binding
  <div key="binding" className="flex size-full items-stretch justify-center bg-sand py-4">
    <span className="flex w-5 flex-col justify-around">
      {[0, 1, 2, 3, 4, 5].map((ring) => (
        <span key={ring} className="h-1.5 rounded-full bg-ink" />
      ))}
    </span>
    <span className="-ms-2 w-28 rounded-e-lg bg-card shadow-md" />
  </div>,
];

export function Finishes({ dict }: { dict: Dictionary["finishes"] }) {
  return (
    <section id="finishes" aria-labelledby="finishes-title" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          id="finishes-title"
          eyebrow={dict.eyebrow}
          title={dict.title}
          description={dict.description}
        />
        <ul className="mt-12 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {dict.items.map((item, index) => (
            <li key={item.name} className="reveal flex">
              <article className="w-full overflow-hidden rounded-2xl border bg-card">
                <div aria-hidden="true" dir="ltr" className="h-32">
                  {swatches[index % swatches.length]}
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
