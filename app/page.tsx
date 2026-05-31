import { Hero } from "@/components/site/hero";
import { StatsSection } from "@/components/site/stats-section";
import { ProductGrid } from "@/components/site/product-grid";
import { SectionHeading } from "@/components/site/section-heading";
import { TestimonialsSection } from "@/components/site/testimonials-section";
import { CtaStrip } from "@/components/site/cta-strip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />

      {/* Products preview */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Os nossos produtos"
            title="Ovos para cada necessidade"
            subtitle="Brancos, vermelhos, caipiras ou granel — todos os dias frescos, certificados e entregues."
            className="mb-12"
          />
          <ProductGrid />
        </div>
      </section>

      <TestimonialsSection />
      <CtaStrip />
    </>
  );
}
