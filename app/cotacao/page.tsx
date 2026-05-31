import type { Metadata } from "next";

import { QuoteForm } from "@/components/forms/quote-form";

export const metadata: Metadata = {
  title: "Encomendas B2B",
  description:
    "Pede uma cotação B2B. Servimos restaurantes, hotéis, supermercados e padarias com entrega diária garantida. Proposta personalizada em menos de 24h.",
};

export default function CotacaoPage() {
  return (
    <section className="min-h-screen bg-cream pt-18">
      <div className="mx-auto max-w-content px-5 py-16 md:px-8 lg:px-12">
        <QuoteForm />
      </div>
    </section>
  );
}
