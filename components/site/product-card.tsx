import Link from "next/link";

import { cn } from "@/lib/utils";
import type { Product } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Image placeholder — warm cream panel with an egg-outline glyph.
// Swap for <Image> with real photography when assets are available.
function EggThumb({ fresh }: { fresh?: boolean }) {
  return (
    <div className="relative flex h-36 items-center justify-center bg-cream-dark">
      <svg viewBox="0 0 80 100" className="h-16 w-16 opacity-30" aria-hidden="true">
        <path
          d="M40 8 C24 8 14 32 14 58 C14 82 26 94 40 94 C54 94 66 82 66 58 C66 32 56 8 40 8 Z"
          fill="none"
          stroke="#2A1F18"
          strokeWidth="2"
        />
      </svg>
      {fresh && (
        <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-sm bg-olive-light px-2.5 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-olive" />
          <span className="font-body text-[9px] font-extrabold uppercase tracking-wide text-olive-dark">
            Fresco
          </span>
        </div>
      )}
    </div>
  );
}

export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  return (
    <Card hover className={cn("overflow-hidden", className)}>
      <EggThumb fresh={product.freshTag} />
      <div className="p-5">
        <Badge variant={product.variant} className="mb-2.5">
          {product.badge}
        </Badge>
        <h3 className="mb-2 font-display text-lg font-normal leading-snug text-charcoal">
          {product.name}
        </h3>
        <p className="mb-3.5 font-body text-xs leading-relaxed text-charcoal/55">
          {product.desc}
        </p>
        <div className="mb-3.5 flex flex-wrap gap-1.5">
          {product.sizes.map((s) => (
            <span
              key={s}
              className="rounded-sm border border-charcoal/15 px-2 py-0.5 font-body text-[10px] font-semibold text-charcoal/55"
            >
              {s}
            </span>
          ))}
        </div>
        <div className="flex items-baseline justify-between">
          <div>
            <span className="font-body text-lg font-bold tabular-nums text-charcoal">
              {product.price}
            </span>
            <span className="ml-1 font-body text-[11px] text-charcoal/40">
              {product.unit}
            </span>
          </div>
          <Button asChild variant="secondary" size="sm">
            <Link href="/cotacao">Pedir cotação</Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
