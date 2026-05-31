import Link from "next/link";

import { WHATSAPP_URL } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { WaIcon } from "@/components/site/wa-icon";

// Dark closing CTA strip used at the foot of the homepage.
export function CtaStrip() {
  return (
    <section className="relative overflow-hidden bg-charcoal-deep py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(245,184,61,0.10) 0%, transparent 65%)",
        }}
      />
      <div className="relative z-[1] mx-auto max-w-content px-5 text-center md:px-8 lg:px-12">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-normal leading-tight tracking-snug text-cream md:text-4xl">
          Encomenda hoje. <em className="italic text-yolk">Recebe amanhã.</em>
        </h2>
        <p className="mx-auto mt-4 max-w-md font-body text-base leading-relaxed text-cream/60">
          Junta-te a mais de 500 negócios que já confiam na Toty Ovos para o
          seu fornecimento diário de ovos.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="primary" size="lg">
            <Link href="/cotacao">Pedir cotação B2B</Link>
          </Button>
          <Button asChild variant="whatsapp" size="lg">
            <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <WaIcon className="h-5 w-5" />
              Falar no WhatsApp
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
