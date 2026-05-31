import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "dark",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <span
        className={cn(
          "font-body text-xs font-extrabold uppercase tracking-wider",
          tone === "dark" ? "text-terra" : "text-yolk"
        )}
      >
        {eyebrow}
      </span>
      <h2
        className={cn(
          "max-w-2xl font-display text-3xl font-normal leading-tight tracking-snug md:text-4xl",
          tone === "dark" ? "text-charcoal" : "text-cream"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "max-w-xl font-body text-base leading-relaxed",
            tone === "dark" ? "text-charcoal/60" : "text-cream/60"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
