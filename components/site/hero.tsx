import Link from "next/link";

import { WHATSAPP_URL } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { WaIcon } from "@/components/site/wa-icon";

const PREVIEW = [
  { name: "Ovos Brancos 30un", price: "Kz 4.500", badge: "Branco", cls: "bg-yolk-light text-charcoal" },
  { name: "Ovos Vermelhos 30un", price: "Kz 5.200", badge: "Vermelho", cls: "bg-terra-light text-terra" },
  { name: "Caipiras Granel 180un", price: "Kz 18.000", badge: "Caipira", cls: "bg-olive-light text-olive-dark" },
];

const TRUST = [
  { num: "+500", label: "Clientes B2B" },
  { num: "21", label: "Províncias" },
  { num: "24h", label: "Entrega" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-charcoal pt-18">
      {/* warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 70% 50%, rgba(245,184,61,0.12) 0%, transparent 65%)",
        }}
      />
      {/* decorative egg outlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 hidden h-[420px] w-[340px] -translate-y-1/2 opacity-50 lg:block"
        style={{
          borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
          border: "1.5px solid rgba(245,184,61,0.20)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-1/2 hidden h-[320px] w-[260px] -translate-y-1/2 opacity-50 lg:block"
        style={{
          borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
          border: "1px solid rgba(245,184,61,0.12)",
        }}
      />

      <div className="relative z-[1] mx-auto grid max-w-site grid-cols-1 items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-28">
        {/* Left — copy */}
        <div className="animate-fade-up">
          <div className="mb-7 inline-flex items-center gap-2 rounded-sm bg-yolk/[0.12] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-olive" />
            <span className="font-body text-[11px] font-extrabold uppercase tracking-wider text-cream/70">
              Angola · 21 Províncias
            </span>
          </div>

          <h1 className="mb-6 font-display text-[clamp(42px,5vw,68px)] font-normal leading-tight tracking-tightest text-cream">
            Ovos frescos.
            <br />
            <em className="italic text-yolk">Todos os dias.</em>
            <br />
            Em todo o lado.
          </h1>

          <p className="mb-10 max-w-[480px] font-body text-md leading-relaxed text-cream/65">
            Da fazenda à tua cozinha em menos de 24h. Fornecemos restaurantes,
            hotéis, supermercados e particulares nas 21 províncias de Angola.
          </p>

          <div className="flex flex-wrap gap-3">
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

          <dl className="mt-12 flex gap-8 border-t border-cream/10 pt-8">
            {TRUST.map((s) => (
              <div key={s.label}>
                <dd className="font-body text-[28px] font-extrabold leading-none tabular-nums text-yolk">
                  {s.num}
                </dd>
                <dt className="mt-1 font-body text-xs tracking-wide text-cream/50">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Right — preview card */}
        <div className="hidden flex-col items-end gap-4 lg:flex">
          <div className="w-[280px] rounded-lg border border-cream/10 bg-cream/[0.05] px-6 py-5 backdrop-blur">
            <div className="mb-3 font-body text-[10px] font-extrabold uppercase tracking-wider text-cream/40">
              Produtos disponíveis
            </div>
            {PREVIEW.map((p, i) => (
              <div
                key={p.name}
                className={
                  "flex items-center justify-between py-2.5" +
                  (i < PREVIEW.length - 1 ? " border-b border-cream/[0.07]" : "")
                }
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`rounded-sm px-1.5 py-0.5 font-body text-[9px] font-extrabold uppercase tracking-wide ${p.cls}`}
                  >
                    {p.badge}
                  </span>
                  <span className="font-body text-[13px] text-cream/80">
                    {p.name}
                  </span>
                </div>
                <span className="font-body text-[13px] font-bold tabular-nums text-cream">
                  {p.price}
                </span>
              </div>
            ))}
          </div>

          <div className="flex w-fit items-center gap-2.5 rounded-md border border-olive/30 bg-olive/20 px-4 py-2.5">
            <span className="h-2 w-2 rounded-full bg-olive" />
            <span className="font-body text-xs font-semibold text-olive-light">
              Entrega confirmada para amanhã
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
