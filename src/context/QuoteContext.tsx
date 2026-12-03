"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";

interface QuoteContextType {
  isOpen: boolean;
  selectedProduct: string;
  openQuote: (productName?: string) => void;
  closeQuote: () => void;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  const router = useRouter();

  // All "Request a Quote" buttons now go to the contact form page,
  // pre-selecting the product when one is given.
  const openQuote = (productName?: string) => {
    if (productName) {
      setSelectedProduct(productName);
    }
    router.push(productName ? `/contact?product=${encodeURIComponent(productName)}#quote-form` : "/contact#quote-form");
  };

  const closeQuote = () => {
    setIsOpen(false);
  };

  return (
    <QuoteContext.Provider value={{ isOpen, selectedProduct, openQuote, closeQuote }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error("useQuote must be used within a QuoteProvider");
  }
  return context;
}
