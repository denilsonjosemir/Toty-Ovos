import type { Metadata } from "next";

import { cn } from "@/lib/utils";
import { PROVINCIAS, LOT_CODES } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Cobertura",
  description:
    "Servimos as 21 províncias de Angola. Entrega diária nas principais cidades, entregas regulares no interior. Códigos de lote para rastreabilidade total.",
};

export default function CoberturaPage() {
  return (
    <section className="min-h-screen bg-cream pt-18">
      <div className="mx-auto max-w-content px-5 py-16 md:px-8 lg:px-12">
        <span className="mb-4 block font-body text-xs font-extrabold uppercase tracking-wider text-terra">
          Cobertura nacional
        </span>
        <h1 className="mb-4 font-display text-[clamp(28px,3.5vw,44px)] font-normal leading-tight tracking-snug text-charcoal">
          Servimos as 21 províncias
          <br />
          de Angola
        </h1>
        <p className="mb-12 max-w-xl font-body text-base leading-relaxed text-charcoal/60">
          Luanda à sede. Entrega diária nas principais cidades. Entregas
          regulares no interior. Sem excepções.
        </p>

        {/* Coverage hero panel */}
        <div className="relative mb-10 flex h-72 items-center justify-center overflow-hidden rounded-lg bg-charcoal">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 40% 50%, rgba(245,184,61,0.08) 0%, transparent 70%)",
            }}
          />
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="absolute h-1.5 w-1.5 rounded-full bg-olive opacity-60"
              style={{
                left: `${15 + (i % 6) * 14}%`,
                top: `${20 + Math.floor(i / 6) * 50}%`,
              }}
            />
          ))}
          <div className="relative z-[1] text-center">
            <div className="font-display text-5xl font-bold tabular-nums leading-none text-yolk">
              21
            </div>
            <div className="mt-2 font-body text-sm text-cream/60">
              províncias · Angola
            </div>
            <div className="mt-1 font-body text-[11px] text-cream/30">
              3 novas em 2024/2025 · cobertura total
            </div>
          </div>
        </div>

        {/* Province grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROVINCIAS.map((p) => (
            <div
              key={p.nome}
              className={cn(
                "relative rounded-md bg-white p-4 shadow-[0_1px_8px_rgba(42,31,24,0.06)]",
                p.destaque
                  ? "border-l-[3px] border-yolk"
                  : p.nova
                    ? "border-l-[3px] border-terra"
                    : "border-l-[3px] border-transparent"
              )}
            >
              {p.nova && (
                <Badge
                  variant="terra"
                  size="sm"
                  className="absolute right-2.5 top-2.5"
                >
                  Nova 2025
                </Badge>
              )}
              <div className="mb-1 flex items-center gap-1.5">
                <span
                  className={cn(
                    "h-1.5 w-1.5 shrink-0 rounded-full",
                    p.destaque ? "bg-yolk" : p.nova ? "bg-terra" : "bg-olive"
                  )}
                />
                <span className="font-body text-[13px] font-bold text-charcoal">
                  {p.nome}
                </span>
              </div>
              <p
                className={cn(
                  "font-body text-[11px] leading-snug text-charcoal/50",
                  p.nova && "pr-12"
                )}
              >
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Lot code traceability key */}
        <div className="mt-9 rounded-lg bg-white p-6 shadow-[0_1px_8px_rgba(42,31,24,0.06)]">
          <div className="mb-1 flex flex-wrap items-baseline justify-between gap-3">
            <span className="font-body text-[10px] font-extrabold uppercase tracking-wider text-terra">
              Códigos de lote · Rastreabilidade
            </span>
            <span className="font-mono text-[10px] text-charcoal/40">
              Ex: Lote 26.05.014 · BNG
            </span>
          </div>
          <p className="mb-4 font-body text-[13px] leading-snug text-charcoal/65">
            Cada lote leva um código de 3 letras indicando a província de origem
            do produtor. Permite rastrear qualquer caixa até à granja.
          </p>
          <ul className="grid grid-cols-1 gap-x-3.5 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
            {LOT_CODES.map((c) => (
              <li
                key={c.code}
                className="flex items-baseline gap-2 border-b border-dashed border-charcoal/10 py-1"
              >
                <span
                  className={cn(
                    "min-w-8 font-mono text-[11px] font-bold tracking-wide",
                    c.nova ? "text-terra" : "text-charcoal"
                  )}
                >
                  {c.code}
                </span>
                <span className="flex-1 font-body text-xs text-charcoal/65">
                  {c.nome}
                </span>
                {c.nova && (
                  <span className="font-body text-[8px] font-extrabold uppercase tracking-wider text-terra">
                    nova
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
