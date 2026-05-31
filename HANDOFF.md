# Handoff — Toty Ovos Website

## Sobre este pacote

Este é um **scaffold Next.js 14 funcional**, não apenas referências em HTML.
Foi gerado a partir do design system existente da Toty Ovos (paleta, tipografia,
componentes, edge states). Os mocks originais eram protótipos HTML/React de
alta fidelidade; aqui foram **reconstruídos como uma app Next.js real** usando
os padrões da stack pedida (App Router, TypeScript, Tailwind, shadcn/ui).

`npm install && npm run dev` arranca à primeira.

## Fidelidade

**Alta fidelidade.** Cores, tipografia, espaçamento, raios, sombras e
interações correspondem ao design system. Substituir apenas os *placeholders*
de imagem (ver abaixo) por fotografia real.

---

## Design tokens

Definidos em `app/globals.css` (`:root`) e mapeados em `tailwind.config.ts`.

### Cores
| Token Tailwind | Hex | Uso |
|---|---|---|
| `yolk` / `yolk-dark` / `yolk-light` | `#F5B83D` / `#D99D20` / `#FBE6A9` | Accent primário, CTAs (usar com parcimónia) |
| `cream` / `cream-dark` | `#FAF6EC` / `#F0EAD6` | Fundo principal |
| `offwhite` | `#FFFDF7` | Fundo alternativo |
| `charcoal` / `charcoal-deep` | `#2A1F18` / `#1E1610` | Texto, secções escuras, footer |
| `terra` / `terra-dark` / `terra-light` | `#B8542A` / `#9B431F` / `#F0D0BF` | CTA secundário, badges, eyebrows |
| `olive` / `olive-dark` / `olive-light` | `#6B7A3F` / `#556130` / `#D4DBBA` | Frescura / sucesso |
| `danger` / `caution` | `#C73E1D` / `#D99D20` | Erros / avisos |
| `whatsapp` | `#25D366` | Botões WhatsApp |

> Nunca usar amarelo como fundo. Charcoal substitui preto puro.

### Tipografia (`next/font`)
- **Fraunces** → `font-display` (títulos, serif editorial, regular 400, itálico para ênfase)
- **Inter** → `font-body` (corpo + UI; numerais com `tabular-nums`)
- **Barlow Condensed** → `font-condensed` (logo)
- Escala: `text-xs`(12) … `text-6xl`(72). Headings: tracking `-0.02em`/`-0.03em`, line-height 1.1–1.2. Corpo: 1.6–1.7.

### Raios · Sombras · Espaçamento
- Raios: `rounded-sm`=6px (badges), `rounded-md`=8px (cards/inputs), `rounded-btn`=10px (botões — **nunca pill**), `rounded-lg`=12px, `rounded-xl`=16px.
- Sombras: `shadow-card`, `shadow-card-hover`, `shadow-modal`, `shadow-nav`.
- Grelha base 8px. Largura máx.: `max-w-site`=1280px, `max-w-content`=1100px.

### Movimento
- Easing `ease-brand` = `cubic-bezier(0.25,0.1,0.25,1)`. Durações 150/200/350/500ms.
- Hover cards: `translateY(-2px)` + sombra mais funda. Press botões: `scale(0.97)`. Sem bounce/spring.

---

## Páginas

| Rota | Ficheiro | Conteúdo |
|---|---|---|
| `/` | `app/page.tsx` | Hero escuro + trust bar, stats, preview de produtos (filtrável), testemunhos, CTA strip |
| `/produtos` | `app/produtos/page.tsx` | Grelha de produtos com chips de filtro (Todos/Branco/Vermelho/Caipira/Granel) |
| `/cotacao` | `app/cotacao/page.tsx` | Pitch B2B + formulário com 3 estados de submit |
| `/cobertura` | `app/cobertura/page.tsx` | Painel "21", grelha das 21 províncias, legenda de códigos de lote |
| `/sobre` | `app/sobre/page.tsx` | História Emilio Toty, citação, valores, fornecedores |
| `/contacto` | `app/contacto/page.tsx` | CTA WhatsApp grande, cartões de contacto, métodos de pagamento |

## Formulário de cotação — estados de submit

`components/forms/quote-form.tsx` (client component):
1. **idle** — formulário editável; validação inline ao re-submeter.
2. **submitting** — botão desativado + spinner ("A enviar…"); `await` simulado de 1.4s.
   → **Substituir** o `setTimeout` por `fetch`/Server Action real.
3. **success** — ecrã de confirmação com check olive + "Nova encomenda".

Validação (espelha `components-form-states.html` do design system):
- **Telefone** (obrigatório): `9XXXXXXXX` ou `+244 9XXXXXXXX`.
- **Empresa** (obrigatório).
- **Email** (opcional): validado só se preenchido.
- Estados de campo: focus (border yolk + glow), error (border danger + bg `#FFF7F4` + `role="alert"`), disabled.

---

## Componentes shadcn/ui

`components/ui/`: `button` (variants: primary/secondary/ghost/whatsapp/dark/link),
`input`, `textarea`, `label`, `select` (Radix), `badge` (variants por categoria de
produto), `card`. Estilizados com os tokens da marca. `components.json` incluído —
podes adicionar mais componentes com `npx shadcn@latest add <nome>`.

## Assets

- Logótipo recriado **inline** em `components/site/logo.tsx` (selo: anel duplo + "T" serif) para não depender de CSS externo.
- SVGs originais em `public/` (`logo-horizontal.svg`, `logo-mark.svg`, `logo-light.svg`) como referência/uso alternativo.
- **Placeholders de imagem**: cartões de produto usam um glifo de ovo em `EggThumb` (`product-card.tsx`); o painel `/cobertura` é decorativo. Substituir por fotografia real (crates/trays, tom quente e dourado) via `next/image`.

## Por fazer (produção)

- Ligar o formulário a um backend (Server Action ou API + WhatsApp Business API).
- Substituir placeholders por fotografia real.
- Self-host das fontes se necessário (atualmente via `next/font/google`).
- Painel B2B (encomendas recorrentes, faturas) — planeado, fora do âmbito.
