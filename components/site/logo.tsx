import { cn } from "@/lib/utils";

/**
 * Toty Ovos seal mark — a stamp-style egg silhouette inside a double
 * ring with a serif "T". Ported from assets/logo-horizontal.svg.
 * `tone` switches between the dark (light bg) and light (dark bg) variants.
 */
export function Logo({
  className,
  showWordmark = true,
  tone = "dark",
}: {
  className?: string;
  showWordmark?: boolean;
  tone?: "dark" | "light";
}) {
  const stroke = tone === "dark" ? "#2A1F18" : "rgba(250,246,236,0.85)";
  const wordmark = tone === "dark" ? "text-charcoal" : "text-cream";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 80 80"
        className="h-9 w-9 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <circle cx="40" cy="40" r="38" stroke={stroke} strokeWidth="2" />
        <circle cx="40" cy="40" r="32" stroke={stroke} strokeWidth="0.8" />
        <text
          x="40"
          y="40"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="30"
          fontWeight="700"
          fill={stroke}
        >
          T
        </text>
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "font-display text-[22px] font-normal tracking-snug",
            wordmark
          )}
        >
          Toty Ovos
        </span>
      )}
    </span>
  );
}
