import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./icon";

type InputProps = Omit<React.ComponentProps<"input">, "size"> & {
  /** Accessible label. Shown above the field, or only for screen readers. */
  label: string;
  hideLabel?: boolean;
  icon?: IconName | null;
  /** Error message. Sets aria-invalid and shows the message under the field. */
  error?: string;
  /** "light" for dark sections (label in light text). */
  tone?: "dark" | "light";
  wrapperClassName?: string;
  /** "solid": white field with a dark placeholder (mail bar on a dark section). */
  variant?: "default" | "solid";
  /** md = 46px (UI KIT), lg = 48px mobile / 50px desktop (mail bar). */
  fieldSize?: "md" | "lg";
};

/**
 * Text input from the UI KIT.
 * States: default (surface bg), hover (white bg), focus (2px lime ring),
 * filled, disabled, error (red border, icon and text + message).
 */
export function Input({
  id,
  label,
  hideLabel = false,
  icon = "envelope",
  error,
  tone = "dark",
  className,
  wrapperClassName,
  variant = "default",
  fieldSize = "md",
  disabled,
  ...props
}: InputProps) {
  const inputId = id ?? props.name;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className={cn("flex flex-col gap-3xs", wrapperClassName)}>
      <label
        htmlFor={inputId}
        className={cn(
          "type-body-strong-s",
          tone === "light" ? "text-text-inverse" : "text-text-primary",
          hideLabel && "sr-only",
        )}
      >
        {label}
      </label>
      <div
        className={cn(
          "relative flex items-center gap-2xs rounded-xs border px-xs transition-colors",
          fieldSize === "lg" ? "h-12 lg:h-[50px]" : "h-[46px]",
          "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-border-accent",
          disabled
            ? "border-border-disabled bg-bg-disabled text-border-disabled"
            : error
              ? "border-border-negative bg-bg-white text-text-negative"
              : variant === "solid"
                ? "border-border-default bg-bg-white text-text-brand"
                : "border-border-default bg-bg-surface text-text-brand hover:bg-bg-white has-[input:focus]:bg-bg-white has-[input:not(:placeholder-shown)]:bg-bg-white",
          className,
        )}
      >
        {icon && <Icon name={icon} />}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={cn(
            "h-full min-w-0 flex-1 bg-transparent type-body outline-none disabled:placeholder:text-border-disabled",
            variant === "solid"
              ? "placeholder:text-text-tertiary"
              : "placeholder:text-text-disabled",
            error ? "text-text-negative" : "text-text-primary",
          )}
          {...props}
        />
      </div>
      {error && (
        <p
          id={errorId}
          className={cn(
            "px-xs type-body-s",
            tone === "light" ? "text-text-negative-on-dark" : "text-text-negative",
          )}
        >
          {error}
        </p>
      )}
    </div>
  );
}
