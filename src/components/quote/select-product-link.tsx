"use client";

import { ArrowUpRight } from "lucide-react";
import { useQuoteSelection } from "./quote-context";

export function SelectProductLink({
  productId,
  productName,
  label,
}: {
  productId: string;
  productName: string;
  label: string;
}) {
  const { setProduct } = useQuoteSelection();
  return (
    <a
      href="#quote"
      onClick={() => setProduct(productId)}
      aria-label={`${label}: ${productName}`}
      className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start rounded-md text-sm font-semibold text-primary outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring"
    >
      {label}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100"
      />
    </a>
  );
}
