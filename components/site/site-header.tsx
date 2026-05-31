"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/data";
import { Logo } from "@/components/site/logo";
import { WaIcon } from "@/components/site/wa-icon";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on route change.
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[100] bg-cream transition-shadow duration-base ease-brand",
        scrolled ? "shadow-nav-scrolled" : "shadow-[0_1px_0_rgba(42,31,24,0.08)]"
      )}
    >
      <div className="mx-auto flex h-18 max-w-site items-center justify-between px-5 md:px-8 lg:px-12">
        <Link href="/" aria-label="Toty Ovos — página inicial">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={cn(
                "border-b-2 py-1 font-body text-sm transition-colors duration-fast ease-brand",
                isActive(l.href)
                  ? "border-yolk font-semibold text-charcoal"
                  : "border-transparent font-medium text-charcoal/65 hover:text-charcoal"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="ghost" size="sm" className="border-[1.5px] border-charcoal/20">
            <Link href="/cotacao">Pedir cotação</Link>
          </Button>
          <Button asChild variant="whatsapp" size="sm">
            <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <WaIcon className="h-4 w-4" />
              WhatsApp
            </Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-md text-charcoal lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-charcoal/10 bg-cream px-5 pb-6 pt-2 lg:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={cn(
                  "border-b border-charcoal/[0.06] py-3 font-body text-base",
                  isActive(l.href)
                    ? "font-bold text-charcoal"
                    : "font-medium text-charcoal/70"
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <Button asChild variant="primary" className="w-full">
              <Link href="/cotacao">Pedir cotação</Link>
            </Button>
            <Button asChild variant="whatsapp" className="w-full">
              <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <WaIcon className="h-[18px] w-[18px]" />
                Falar no WhatsApp
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
