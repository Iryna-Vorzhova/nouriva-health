import { cn } from "@/lib/cn";
import { Icon } from "./icon";

type PlusToggleProps = {
  open: boolean;
  /** Closed state: "light" plus on a dark bg, "dark" plus, or "filled" (brand circle, light plus). */
  tone?: "light" | "dark" | "filled";
  className?: string;
};

/**
 * "slider-plus" from the UI KIT: a 32px circle with a lime border.
 * Hover and open: lime fill. Open: the plus turns 45° (becomes ×). Decorative only.
 */
export function PlusToggle({ open, tone = "light", className }: PlusToggleProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-8 shrink-0 items-center justify-center rounded-pill border border-border-accent transition-colors duration-300",
        open
          ? "bg-bg-accent text-text-primary"
          : tone === "filled"
            ? "bg-bg-brand text-text-inverse"
            : tone === "light"
              ? "text-text-inverse"
              : "text-text-primary",
        "group-hover/toggle:bg-bg-accent group-hover/toggle:text-text-primary",
        className,
      )}
    >
      <Icon
        name="plus"
        size={16}
        className={cn("transition-transform duration-300", open && "rotate-45")}
      />
    </span>
  );
}
