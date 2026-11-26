"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type QuoteSelection = {
  product: string;
  setProduct: (product: string) => void;
};

const QuoteContext = createContext<QuoteSelection | null>(null);

/** Lets any product card choose what the quote form is about. */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const [product, setProduct] = useState("");
  return (
    <QuoteContext.Provider value={{ product, setProduct }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuoteSelection() {
  const selection = useContext(QuoteContext);
  if (!selection) throw new Error("useQuoteSelection needs a QuoteProvider");
  return selection;
}
