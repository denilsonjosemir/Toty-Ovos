# Toty Ovos — Website

Site institucional B2B da Toty Ovos, distribuidora de ovos de Angola.
Construído com **Next.js 14 (App Router) · TypeScript · Tailwind CSS · shadcn/ui**.

## Setup

```bash
npm install
npm run dev
```

Abre **http://localhost:3000**. (Requer Node 18.17+.)

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servir o build de produção |
| `npm run lint` | ESLint (next/core-web-vitals) |

## Estrutura

```
app/
  layout.tsx            Root layout — fontes (next/font), header, footer, WhatsApp flutuante
  globals.css           Tokens do design system + variáveis shadcn
  page.tsx              / — homepage (hero, stats, produtos, testemunhos, CTA)
  produtos/page.tsx     /produtos — grelha filtrável
  cotacao/page.tsx      /cotacao — formulário B2B (3 estados de submit)
  cobertura/page.tsx    /cobertura — 21 províncias + códigos de lote
  sobre/page.tsx        /sobre — legado Emilio Toty + valores
  contacto/page.tsx     /contacto — WhatsApp, telefone, email, pagamento
  not-found.tsx         404
  icon.svg              Favicon (selo Toty)
components/
  ui/                   shadcn/ui (button, input, textarea, label, select, badge, card)
  site/                 Header, Footer, Hero, secções, logo, ícone WhatsApp, botão flutuante
  forms/quote-form.tsx  Formulário de cotação com validação + estados idle/submitting/success
lib/
  data.ts               Conteúdo (produtos, províncias, códigos de lote, testemunhos)
  utils.ts              cn() — clsx + tailwind-merge
public/                 Logótipos SVG (horizontal, mark, light)
```

## Design system

As cores, tipografia e tokens estão em `app/globals.css` (variáveis CSS) e
mapeados em `tailwind.config.ts` (`theme.extend`). Fontes carregadas via
`next/font/google`: **Fraunces** (títulos), **Inter** (corpo/UI),
**Barlow Condensed** (logo). Detalhes em `HANDOFF.md`.

## Acessibilidade

WCAG AA: contraste validado, `aria-label`/`aria-current`/`aria-invalid`,
skip-link, focus ring visível (`--color-yolk`), navegação por teclado.
