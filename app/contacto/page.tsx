import type { Metadata } from "next";
import Link from "next/link";

import { WHATSAPP_URL, PHONE, EMAIL, PAYMENT_METHODS } from "@/lib/data";
import { WaIcon } from "@/components/site/wa-icon";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Fala connosco. O WhatsApp é o canal mais rápido. Para encomendas B2B ou dúvidas gerais, estamos disponíveis todos os dias.",
};

const CARDS = [
  { label: "Telefone", value: PHONE, sub: "Seg–Sáb, 07h–18h" },
  { label: "Email", value: EMAIL, sub: "Resposta em 24h" },
  { label: "Morada", value: "Bairro Talatona", sub: "Município de Belas, Luanda" },
];

export default function ContactoPage() {
  return (
    <section className="min-h-screen bg-cream pt-18">
      <div className="mx-auto max-w-2xl px-5 py-16 text-center md:px-8 lg:px-12">
        <span className="mb-4 block font-body text-xs font-extrabold uppercase tracking-wider text-terra">
          Contacto
        </span>
        <h1 className="mb-4 font-display text-[clamp(28px,3.5vw,44px)] font-normal leading-tight tracking-snug text-charcoal">
          Fala connosco
        </h1>
        <p className="mx-auto mb-12 max-w-md font-body text-base leading-relaxed text-charcoal/60">
          O WhatsApp é o canal mais rápido. Para encomendas B2B ou dúvidas
          gerais, estamos disponíveis todos os dias.
        </p>

        <Link
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-10 inline-flex items-center gap-2.5 rounded-lg bg-whatsapp px-9 py-4 font-body text-[17px] font-bold text-white shadow-[0_4px_20px_rgba(37,211,102,0.3)] transition-transform duration-base ease-brand hover:scale-[1.02] active:scale-[0.98]"
        >
          <WaIcon className="h-[22px] w-[22px]" />
          Falar no WhatsApp
        </Link>

        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          {CARDS.map((c) => (
            <div
              key={c.label}
              className="rounded-md bg-white p-5 text-left shadow-[0_2px_10px_rgba(42,31,24,0.07)]"
            >
              <div className="mb-2 font-body text-[10px] font-extrabold uppercase tracking-wider text-charcoal/40">
                {c.label}
              </div>
              <div className="mb-0.5 font-body text-sm font-semibold text-charcoal">
                {c.value}
              </div>
              <div className="font-body text-[11px] text-charcoal/45">
                {c.sub}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-md bg-white px-5 py-4 shadow-[0_1px_8px_rgba(42,31,24,0.06)]">
          <span className="font-body text-xs text-charcoal/55">
            Pagamento aceite:
          </span>
          {PAYMENT_METHODS.map((m) => (
            <span
              key={m}
              className="rounded-sm bg-yolk-light px-2.5 py-1 font-body text-[10px] font-bold text-charcoal"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
