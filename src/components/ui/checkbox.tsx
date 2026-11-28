import { cn } from "@/lib/cn";
import { Icon } from "./icon";

type CheckboxProps = Omit<React.ComponentProps<"input">, "type"> & {
  label: React.ReactNode;
  /** "light" for dark sections (mail bar). */
  tone?: "dark" | "light";
  error?: string;
};

/**
 * Consent checkbox (RODO). 18px box, 1.5px border, radius 4px, inside a
 * 34px clickable zone ("Wrapper checkbox" 2809:74491, padding 8px).
 * The whole label is clickable too. States:
 * - default: outline box
 * - hover (zone or label): the zone gets a soft background, the box a lime border
 * - focus-visible: 2px lime ring around the zone
 * - checked: lime box with a dark check (hover keeps the darker lime)
 * - error: red box border + message (aria-invalid, aria-describedby)
 * - disabled: 40% opacity, no pointer
 * Never checked by default: do not pass defaultChecked for a consent.
 */
export function Checkbox({
  id,
  label,
  tone = "dark",
  error,
  className,
  disabled,
  ...props
}: CheckboxProps) {
  const inputId = id ?? props.name;
  const errorId = error ? `${inputId}-error` : undefined;
  const light = tone === "light";
  return (
    <div className={cn("flex flex-col gap-3xs", className)}>
      <label
        htmlFor={inputId}
        className={cn(
          "group/check flex items-start gap-3xs",
          disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer",
        )}
      >
        {/* Clickable zone: 8px around the 18px box. */}
        <span
          className={cn(
            "relative -mt-[7px] -ml-2xs inline-flex size-[34px] shrink-0 items-center justify-center rounded-xs transition-colors",
            "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-border-accent",
            !disabled &&
              (light
                ? "group-hover/check:bg-bg-white/10"
                : "group-hover/check:bg-bg-accent-subtle"),
          )}
        >
          <input
            id={inputId}
            type="checkbox"
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={errorId}
            className={cn(
              "peer size-[18px] appearance-none rounded-xs border-[1.5px] bg-transparent transition-colors outline-none",
              disabled ? "cursor-not-allowed" : "cursor-pointer",
              error
                ? light
                  ? "border-text-negative-on-dark"
                  : "border-border-negative"
                : light
                  ? "border-border-inverse"
                  : "border-border-default",
              !disabled && !error && light && "group-hover/check:border-border-accent",
              "checked:border-border-accent checked:bg-bg-accent",
              !disabled &&
                "checked:group-hover/check:border-button-accent-hover checked:group-hover/check:bg-button-accent-hover",
            )}
            {...props}
          />
          <Icon
            name="check"
            size={14}
            className="pointer-events-none absolute text-text-primary opacity-0 peer-checked:opacity-100"
          />
        </span>
        <span className={cn("type-caption", light ? "text-text-inverse" : "text-text-primary")}>
          {label}
        </span>
      </label>
      {error && (
        <p
          id={errorId}
          className={cn(
            "pl-[30px] type-body-s",
            light ? "text-text-negative-on-dark" : "text-text-negative",
          )}
        >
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
