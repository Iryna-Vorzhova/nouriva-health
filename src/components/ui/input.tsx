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
          "relative flex h-[46px] items-center gap-2xs rounded-xs border px-xs transition-colors",
          "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-border-accent",
          disabled
            ? "border-border-disabled bg-bg-disabled text-border-disabled"
            : error
              ? "border-border-negative bg-bg-white text-text-negative"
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
            "h-full min-w-0 flex-1 bg-transparent type-body outline-none placeholder:text-text-disabled disabled:placeholder:text-border-disabled",
            error ? "text-text-negative" : "text-text-primary",
          )}
          {...props}
        />
      </div>
      {error && (
        <p id={errorId} className="px-xs type-body-s text-text-negative">
          {error}
        </p>
      )}
    </div>
  );
}
