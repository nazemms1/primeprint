import Image from "next/image";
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
            <li key={item.name} className="reveal flex">
              <article className="w-full overflow-hidden rounded-2xl border bg-card">
                {/* The heading below already names what the photo shows. */}
                <Image
                  src={finishImages[index]}
                  alt=""
                  width={480}
                  height={270}
                  className="aspect-video w-full object-cover"
                />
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
