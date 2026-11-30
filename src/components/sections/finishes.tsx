import Image from "next/image";
import { FoilCard } from "@/components/motion/foil-card";
import { Reveal } from "@/components/motion/reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { finishImages } from "@/lib/media";
import { SectionHeading } from "./section-heading";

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
        <ul className="mt-12 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {dict.items.map((item, index) => (
            <li key={item.name} className="flex">
              <Reveal delay={index * 80} className="flex w-full">
                <FoilCard>
                  <div className="relative aspect-video overflow-hidden bg-mist">
                    {/* The heading below already names what the photo shows. */}
                    <Image
                      src={finishImages[index]}
                      alt=""
                      width={480}
                      height={270}
                      className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex-1 p-5">
                    <h3 className="text-lg font-bold transition-colors group-hover:text-brand-teal">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-1 w-0 bg-gradient-to-r from-brand-teal via-brand-teal-mid to-brand-coral transition-all duration-300 group-hover:w-full"
                  />
                </FoilCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
