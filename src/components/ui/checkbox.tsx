import { cn } from "@/lib/cn";
import { Icon } from "./icon";

type CheckboxProps = Omit<React.ComponentProps<"input">, "type"> & {
  label: React.ReactNode;
  /** "light" for dark sections (mail bar). */
  tone?: "dark" | "light";
  error?: string;
};

/**
 * Consent checkbox (RODO). 18px box, 1.5px border, radius 4px.
 * Never checked by default: do not pass defaultChecked for a consent.
 */
export function Checkbox({ id, label, tone = "dark", error, className, ...props }: CheckboxProps) {
  const inputId = id ?? props.name;
  const errorId = error ? `${inputId}-error` : undefined;
  return (
    <div className={cn("flex flex-col gap-3xs", className)}>
      <label htmlFor={inputId} className="flex cursor-pointer items-start gap-2xs">
        <span className="relative mt-px inline-flex size-[18px] shrink-0">
          <input
            id={inputId}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={errorId}
            className={cn(
              "peer size-[18px] cursor-pointer appearance-none rounded-xs border-[1.5px] transition-colors",
              "checked:border-border-accent checked:bg-bg-accent",
              tone === "light" ? "border-border-inverse" : "border-border-default",
              error && "border-border-negative",
            )}
            {...props}
          />
          <Icon
            name="check"
            size={14}
            className="pointer-events-none absolute top-0.5 left-0.5 text-text-primary opacity-0 peer-checked:opacity-100"
          />
        </span>
        <span
          className={cn(
            "type-caption",
            tone === "light" ? "text-text-inverse" : "text-text-primary",
          )}
        >
          {label}
        </span>
      </label>
      {error && (
        <p id={errorId} className="pl-[26px] type-body-s text-text-negative">
          {error}
        </p>
      )}
    </div>
  );
}

/** "checkmark" from the UI KIT: a list item with a lime round check. Use inside <ul>. */
export function CheckItem({ className, children, ...props }: React.ComponentProps<"li">) {
  return (
    <li className={cn("flex items-center gap-2xs", className)} {...props}>
      <span
        aria-hidden="true"
        className="inline-flex size-6 shrink-0 items-center justify-center rounded-pill border border-border-accent bg-bg-accent text-text-brand"
      >
        <Icon name="check" size={16} />
      </span>
      <span className="flex-1 type-body text-text-primary">{children}</span>
    </li>
  );
}
