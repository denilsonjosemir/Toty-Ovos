import Link from "next/link";

import { cn } from "@/lib/utils";
import {
  NAV_LINKS,
  WHATSAPP_URL,
  PHONE,
  EMAIL,
  PROVINCIAS,
  PROVINCIAS_NOVAS,
  PAYMENT_METHODS,
} from "@/lib/data";
import { Logo } from "@/components/site/logo";
import { WaIcon } from "@/components/site/wa-icon";

function ColTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 font-body text-[10px] font-extrabold uppercase tracking-wider text-cream/35">
      {children}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-charcoal-deep pt-16 text-cream">
      <div className="mx-auto max-w-site px-5 pb-12 md:px-8 lg:px-12">
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] lg:gap-12">
          {/* Brand */}
          <div>
            <Logo tone="light" className="mb-5" />
            <p className="mb-5 max-w-[280px] font-body text-[13px] leading-relaxed text-cream/55">
              A distribuidora de ovos de confiança de Angola. Da fazenda à tua
              mesa, todos os dias, sem falhas.
            </p>
            <address className="font-body text-xs not-italic leading-loose text-cream/40">
              <div>Bairro Talatona, Município de Belas</div>
              <div>Luanda, Angola</div>
            </address>
          </div>

          {/* Navigation */}
          <nav aria-label="Rodapé — navegação">
            <ColTitle>Navegação</ColTitle>
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block py-1 font-body text-[13px] text-cream/65 transition-colors duration-fast hover:text-cream"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <ColTitle>Contacto</ColTitle>
            <div className="flex flex-col gap-3">
              <Link
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-body text-[13px] font-semibold text-whatsapp"
              >
                <WaIcon className="h-4 w-4" /> WhatsApp
              </Link>
              <Link
                href={`tel:${PHONE.replace(/\s/g, "")}`}
                className="font-body text-[13px] text-cream/65 hover:text-cream"
              >
                {PHONE}
              </Link>
              <Link
                href={`mailto:${EMAIL}`}
                className="font-body text-[13px] text-cream/65 hover:text-cream"
              >
                {EMAIL}
              </Link>
              <div className="mt-1">
                <div className="mb-1.5 font-body text-[10px] font-bold uppercase tracking-wider text-cream/30">
                  Pagamento
                </div>
                {PAYMENT_METHODS.map((m) => (
                  <div key={m} className="py-0.5 font-body text-[11px] text-cream/45">
                    {m}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Provinces */}
          <div>
            <ColTitle>Províncias cobertas</ColTitle>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
              {PROVINCIAS.map((p) => {
                const isNova = PROVINCIAS_NOVAS.includes(p.nome);
                return (
                  <li key={p.nome} className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        "h-1 w-1 shrink-0 rounded-full",
                        isNova ? "bg-yolk" : "bg-olive"
                      )}
                    />
                    <span
                      className={cn(
                        "font-body text-[10px]",
                        isNova
                          ? "font-semibold text-yolk/85"
                          : "text-cream/50"
                      )}
                    >
                      {p.nome}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cream/[0.08] pt-6">
          <span className="font-body text-[11px] text-cream/30">
            © {new Date().getFullYear()} Toty Ovos · Distribuidora de Ovos ·
            Luanda, Angola
          </span>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-olive" />
            <span className="font-body text-[11px] text-cream/40">
              Entrega disponível em todo o país
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
