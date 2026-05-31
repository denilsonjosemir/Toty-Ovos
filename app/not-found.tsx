import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-cream pt-18">
      <div className="px-5 text-center">
        <div className="font-display text-6xl font-bold tabular-nums text-yolk">
          404
        </div>
        <h1 className="mb-3 mt-4 font-display text-2xl text-charcoal">
          Página não encontrada
        </h1>
        <p className="mb-8 font-body text-base text-charcoal/60">
          A página que procuras não existe ou foi movida.
        </p>
        <Button asChild variant="primary">
          <Link href="/">Voltar ao início</Link>
        </Button>
      </div>
    </section>
  );
}
