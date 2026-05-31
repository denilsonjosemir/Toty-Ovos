import type { Metadata } from "next";

import { ProductGrid } from "@/components/site/product-grid";
import { SectionHeading } from "@/components/site/section-heading";

export const metadata: Metadata = {
  title: "Produtos",
  description:
    "Ovos brancos, vermelhos, caipiras e granel B2B. Todos os dias frescos, certificados e entregues nas 21 províncias de Angola.",
};

export default function ProdutosPage() {
  return (
    <section className="min-h-screen bg-cream pt-18">
      <div className="mx-auto max-w-site px-5 py-16 md:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Os nossos produtos"
          title="Ovos para cada necessidade"
          subtitle="Brancos, vermelhos, caipiras ou granel — todos os dias frescos, certificados e entregues. Filtra por categoria abaixo."
          className="mb-12"
        />
        <ProductGrid />
      </div>
    </section>
  );
}
