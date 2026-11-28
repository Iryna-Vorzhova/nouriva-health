import { cn } from "@/lib/cn";

export type PillVariant = "brand" | "surface" | "ink" | "accent";

const variants: Record<PillVariant, string> = {
  brand: "bg-bg-brand text-text-inverse",
  surface: "border-2 border-border-default bg-bg-surface text-text-primary",
  ink: "bg-bg-inverse text-text-accent",
  accent: "bg-bg-accent text-text-primary",
};

type PillProps = React.ComponentProps<"span"> & {
  /** UI KIT "Pill" Style: Brand / Surface / Ink / Accent. */
  variant?: PillVariant;
};

/** "Bez …" pill from the section „To nie jest plan dietetyczny”. */
export function Pill({ variant = "brand", className, ...props }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill px-l py-xs type-title-l whitespace-nowrap lg:px-[44px] lg:py-m",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
