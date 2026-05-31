import { cn } from "@/lib/utils";
import { STATS } from "@/lib/data";

export function StatsSection() {
  return (
    <section className="bg-charcoal py-20">
      <div className="mx-auto grid max-w-site grid-cols-2 gap-8 px-5 md:px-8 lg:grid-cols-4 lg:px-12">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={cn(
              i % 4 !== 0 && "lg:border-l lg:border-cream/[0.08] lg:pl-8"
            )}
          >
            <div className="font-body text-[44px] font-extrabold leading-none tabular-nums text-yolk">
              {s.num}
            </div>
            <div className="mb-1 mt-2 font-display text-lg text-cream">
              {s.label}
            </div>
            <div className="font-body text-xs leading-normal text-cream/40">
              {s.sub}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
