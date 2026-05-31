import type { Metadata } from "next";
import { Fraunces, Inter, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";

// ── Fonts (self-optimised by next/font, no layout shift) ──
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Toty Ovos — Ovos frescos. Todos os dias. Em todo o lado.",
    template: "%s · Toty Ovos",
  },
  description:
    "Distribuidora de ovos de Angola. Da fazenda à tua cozinha em menos de 24h. Fornecemos restaurantes, hotéis, supermercados e particulares nas 21 províncias.",
  metadataBase: new URL("https://totyovos.ao"),
  openGraph: {
    title: "Toty Ovos",
    description: "Ovos frescos. Todos os dias. Em todo o lado.",
    locale: "pt_AO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-AO"
      className={`${fraunces.variable} ${inter.variable} ${barlow.variable}`}
    >
      <body className="min-h-screen bg-cream font-body text-charcoal">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Saltar para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
