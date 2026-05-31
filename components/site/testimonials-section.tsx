import { Star } from "lucide-react";

import { TESTIMONIALS } from "@/lib/data";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";

export function TestimonialsSection() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
        <SectionHeading
          eyebrow="O que dizem os nossos clientes"
          title="Parceiros que confiam em nós"
          className="mb-12"
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <Card key={t.name} className="p-6">
              <div className="mb-4 flex gap-0.5" aria-label="5 estrelas">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-3.5 w-3.5 fill-yolk text-yolk"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="mb-5 font-display text-[15px] italic leading-relaxed text-charcoal">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-2.5 border-t border-charcoal/[0.07] pt-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-dark font-body text-xs font-bold text-charcoal">
                  {t.initials}
                </span>
                <div>
                  <div className="font-body text-[13px] font-bold text-charcoal">
                    {t.name}
                  </div>
                  <div className="font-body text-[11px] text-charcoal/50">
                    {t.role} · {t.province}
                  </div>
                </div>
              </figcaption>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
