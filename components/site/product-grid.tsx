"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { PRODUCTS, PRODUCT_FILTERS } from "@/lib/data";
import { ProductCard } from "@/components/site/product-card";

export function ProductGrid() {
  const [active, setActive] = useState<string>("todos");
  const shown =
    active === "todos"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.badge === active);

  return (
    <div>
      {/* Filter chips */}
      <div
        role="tablist"
        aria-label="Filtrar produtos"
        className="mb-9 flex flex-wrap gap-2"
      >
        {PRODUCT_FILTERS.map((f) => {
          const selected = active === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(f)}
              className={cn(
                "rounded-md border-[1.5px] px-4 py-2 font-body text-[13px] font-semibold text-charcoal transition-all duration-fast ease-brand",
                selected
                  ? "border-yolk bg-yolk"
                  : "border-charcoal/15 bg-white hover:border-charcoal/30"
              )}
            >
              {f === "todos" ? "Todos" : f}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
