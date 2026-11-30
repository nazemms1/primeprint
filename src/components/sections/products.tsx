import Image from "next/image";
import { CropMarks } from "@/components/brand/marks";
import { Reveal } from "@/components/motion/reveal";
import { SelectProductLink } from "@/components/quote/select-product-link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { ProductId } from "@/i18n/get-dictionary";
import { productImages } from "@/lib/media";
import { SectionHeading } from "./section-heading";

export function Products({ dict }: { dict: Dictionary["products"] }) {
  const products = Object.entries(dict.items) as [
    ProductId,
    Dictionary["products"]["items"][ProductId],
  ][];

  return (
    <section id="products" aria-labelledby="products-title" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          id="products-title"
          eyebrow={dict.eyebrow}
          title={dict.title}
          description={dict.description}
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(([id, product], index) => (
            <li key={id} className="flex">
              <Reveal delay={index * 70} className="flex w-full">
                <article className="group relative flex w-full flex-col rounded-2xl border border-border/80 bg-card p-3 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-teal-mid/40 hover:shadow-xl hover:shadow-brand-teal/10">
                  <CropMarks className="text-brand-teal-mid opacity-0 transition-all duration-300 group-hover:opacity-100" />
                  <div className="sheen-surface relative aspect-[4/3] overflow-hidden rounded-xl bg-mist">
                    <Image
                      src={productImages[id]}
                      alt={product.name}
                      width={720}
                      height={540}
                      className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 start-2.5 rounded-full bg-card/90 px-2.5 py-0.5 font-heading text-xs font-bold text-ink/80 shadow-xs backdrop-blur-sm transition-colors group-hover:bg-brand-teal group-hover:text-white"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-2 pt-4 pb-1">
                    <h3 className="text-lg font-bold transition-colors group-hover:text-brand-teal">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 mb-2 leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-2">
                      <SelectProductLink
                        productId={id}
                        productName={product.name}
                        label={dict.request}
                      />
                      <span aria-hidden="true" className="flex items-center gap-1 opacity-60 transition-opacity group-hover:opacity-100">
                        <span className="size-1.5 rounded-full bg-brand-teal" />
                        <span className="size-1.5 rounded-full bg-brand-teal-mid" />
                        <span className="size-1.5 rounded-full bg-brand-coral" />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
