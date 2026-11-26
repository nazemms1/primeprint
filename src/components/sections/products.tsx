import Image from "next/image";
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
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(([id, product]) => (
            <li key={id} className="reveal flex">
              <article className="group relative flex w-full flex-col rounded-2xl border bg-card p-3 transition-shadow hover:shadow-xl hover:shadow-ink/10">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-mist">
                  <Image
                    src={productImages[id]}
                    alt={product.name}
                    width={720}
                    height={540}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-1 flex-col px-2 pt-4 pb-1">
                  <h3 className="text-lg font-bold">{product.name}</h3>
                  <p className="mt-1.5 mb-2 leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>
                  <SelectProductLink
                    productId={id}
                    productName={product.name}
                    label={dict.request}
                  />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
