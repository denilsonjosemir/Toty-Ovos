import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "O legado Emilio Toty. De um fornecedor e uma carrinha ao maior distribuidor de ovos de Angola. O melhor ovo começa no produtor certo.",
};

const HISTORY = [
  "A Toty Ovos nasceu da visão de Emilio Toty — um empreendedor luandense que acreditava que Angola merecia ovos de qualidade, entregues com rigor, todos os dias.",
  "Começámos com um único fornecedor e uma carrinha. Hoje somos o maior distribuidor de ovos do país, com parceiros em todas as províncias e uma frota de distribuição moderna.",
  "O princípio nunca mudou: o melhor ovo começa no produtor certo. Por isso trabalhamos apenas com granjas certificadas, com rastreabilidade total, e recusamos qualquer compromisso de qualidade.",
];

const VALORES: [string, string][] = [
  ["Fiabilidade", "Encomenda hoje. Recebe amanhã. Sem excepções."],
  ["Qualidade", "Só trabalhamos com produtores certificados."],
  ["Raízes angolanas", "Fundado em Luanda. Servindo todo o país."],
];

const FORNECEDORES = ["Luanda", "Benguela", "Huambo", "Huíla", "Bié"];

export default function SobrePage() {
  return (
    <section className="min-h-screen bg-cream pt-18">
      <div className="mx-auto max-w-content px-5 py-16 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Story */}
          <div>
            <span className="mb-4 block font-body text-xs font-extrabold uppercase tracking-wider text-terra">
              A nossa história
            </span>
            <h1 className="mb-6 font-display text-[clamp(28px,3.5vw,44px)] font-normal leading-tight tracking-snug text-charcoal">
              O legado Emilio Toty
            </h1>
            <div className="flex flex-col gap-4">
              {HISTORY.map((t, i) => (
                <p
                  key={i}
                  className="font-body text-base leading-loose text-charcoal/70"
                >
                  {t}
                </p>
              ))}
            </div>
            <blockquote className="mt-8 border-l-[3px] border-yolk pl-5">
              <p className="mb-2 font-display text-xl italic leading-snug text-charcoal">
                &ldquo;O melhor ovo de Angola começa no produtor certo.&rdquo;
              </p>
              <cite className="font-body text-xs not-italic text-charcoal/50">
                — Emilio Toty, Fundador
              </cite>
            </blockquote>
          </div>

          {/* Side cards */}
          <div className="flex flex-col gap-4">
            <div className="rounded-lg bg-charcoal p-7 text-cream">
              <div className="mb-4 font-body text-xs font-extrabold uppercase tracking-wider text-cream/40">
                Os nossos valores
              </div>
              {VALORES.map(([t, d]) => (
                <div key={t} className="mb-4 flex gap-3 last:mb-0">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yolk" />
                  <div>
                    <div className="mb-0.5 font-body text-sm font-bold text-cream">
                      {t}
                    </div>
                    <div className="font-body text-xs leading-snug text-cream/50">
                      {d}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-lg bg-white p-6 shadow-card">
              <div className="mb-4 font-body text-xs font-extrabold uppercase tracking-wider text-terra">
                Fornecedores parceiros
              </div>
              <p className="mb-3 font-body text-[13px] leading-relaxed text-charcoal/65">
                Trabalhamos com múltiplos produtores certificados em todo o
                país, garantindo diversidade de fornecimento e consistência de
                qualidade mesmo em picos de procura.
              </p>
              <div className="flex flex-wrap gap-2">
                {FORNECEDORES.map((p) => (
                  <span
                    key={p}
                    className="rounded-sm bg-olive-light px-2.5 py-1 font-body text-[10px] font-bold text-olive-dark"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
