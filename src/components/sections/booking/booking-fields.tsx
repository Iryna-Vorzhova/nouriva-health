import { cn } from "@/lib/cn";

/*
 * Form parts of the booking form, in the style of the UI KIT (Input, Checkbox).
 * Radio parts use a native <input type="radio"> (visually hidden) inside a <label>,
 * so the arrow keys, Space and screen readers work like in any radio group.
 * States: hover, focus-visible (ring on the label), selected (:checked), error, disabled.
 */

/** Error message under a field or a group. `id` is used in aria-describedby. */
export function FieldError({ id, children }: { id: string; children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="type-body-s text-text-negative">
      {children}
    </p>
  );
}

/* ---------- Textarea ---------- */

type TextareaProps = React.ComponentProps<"textarea"> & {
  label: string;
  error?: string;
  /** Short help text under the label. */
  hint?: string;
  wrapperClassName?: string;
};

/**
 * Multi-line text field. Same look as the UI KIT Input:
 * default surface bg, hover / focus / filled white bg, 2px lime ring on focus,
 * red border + message on error, grey on disabled.
 */
export function Textarea({
  id,
  label,
  error,
  hint,
  className,
  wrapperClassName,
  disabled,
  ...props
}: TextareaProps) {
  const inputId = id ?? props.name;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("flex flex-col gap-3xs", wrapperClassName)}>
      <label htmlFor={inputId} className="type-body-strong-s text-text-primary">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="type-caption text-text-secondary">
          {hint}
        </p>
      )}
      <textarea
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "min-h-[120px] w-full resize-y rounded-xs border px-xs py-xs type-body transition-colors outline-none",
          "focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-border-accent",
          "placeholder:text-text-disabled",
          disabled
            ? "cursor-not-allowed border-border-disabled bg-bg-disabled text-text-disabled"
            : error
              ? "border-border-negative bg-bg-white text-text-negative"
              : "border-border-default bg-bg-surface text-text-primary hover:bg-bg-white focus:bg-bg-white",
          className,
        )}
        {...props}
      />
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}

/* ---------- Group (fieldset + legend) ---------- */

type ChoiceGroupProps = Omit<React.ComponentProps<"fieldset">, "children"> & {
  legend: React.ReactNode;
  legendClassName?: string;
  /** Hide the legend visually (it stays for screen readers). */
  hideLegend?: boolean;
  error?: string;
  errorId: string;
  children: React.ReactNode;
};

/** A radio group: <fieldset> + <legend>, the error is linked with aria-describedby. */
export function ChoiceGroup({
  legend,
  legendClassName,
  hideLegend,
  error,
  errorId,
  className,
  children,
  ...props
}: ChoiceGroupProps) {
  return (
    <fieldset
      aria-describedby={error ? errorId : undefined}
      className={cn("flex min-w-0 flex-col gap-s", className)}
      {...props}
    >
      <legend className={cn("mb-s", hideLegend && "sr-only", legendClassName)}>{legend}</legend>
      {children}
      <FieldError id={errorId}>{error}</FieldError>
    </fieldset>
  );
}

/* ---------- Radio card (program choice) ---------- */

type RadioCardProps = Omit<React.ComponentProps<"input">, "type" | "title"> & {
  title: React.ReactNode;
  meta?: React.ReactNode;
  invalid?: boolean;
};

/**
 * A radio as a card: radio dot + title + small meta line.
 * hover: white bg · selected: lime bg, filled dot · focus-visible: ring · error: red border ·
 * disabled: 40% opacity.
 */
export function RadioCard({ title, meta, invalid, disabled, className, ...props }: RadioCardProps) {
  return (
    <label
      className={cn(
        "group/radio flex items-start gap-xs rounded-s border bg-bg-surface p-s transition-colors",
        invalid ? "border-border-negative" : "border-border-default",
        "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-border-default",
        "has-[input:checked]:bg-bg-accent",
        disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer hover:bg-bg-white",
        className,
      )}
    >
      <input type="radio" disabled={disabled} className="peer sr-only" {...props} />
      {/* Radio dot: 18px ring, brand dot when selected. */}
      <span
        aria-hidden="true"
        className={cn(
          "mt-px inline-flex size-[18px] shrink-0 items-center justify-center rounded-pill border-[1.5px] bg-bg-surface transition-colors",
          invalid ? "border-border-negative" : "border-border-default",
          "after:size-2 after:scale-0 after:rounded-pill after:bg-bg-brand after:transition-transform peer-checked:after:scale-100",
        )}
      />
      <span className="flex min-w-0 flex-col gap-3xs">
        <span className="type-body-strong text-text-primary">{title}</span>
        {meta && <span className="type-caption text-text-secondary">{meta}</span>}
      </span>
    </label>
  );
}

/* ---------- Calendar day ---------- */

type CalendarDayProps = Omit<React.ComponentProps<"input">, "type"> & {
  day: number;
  /** Full date for screen readers, e.g. "wtorek, 1 grudnia 2026". */
  srLabel: string;
  invalid?: boolean;
};

/**
 * "Calendar day" (Figma 2763:3679), state Available / Selected. 40px on mobile, 48px on desktop.
 * Available: subtle bg + brand border · hover: lime bg · Selected: brand bg, light text ·
 * focus-visible: ring · error: red border · disabled (all hours booked): muted, no pointer.
 */
export function CalendarDay({ day, srLabel, invalid, disabled, ...props }: CalendarDayProps) {
  return (
    <label
      className={cn(
        "relative flex size-10 shrink-0 items-center justify-center rounded-pill border type-body-strong-s transition-colors lg:size-12",
        "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-border-default",
        disabled
          ? "cursor-not-allowed border-border-disabled text-text-muted line-through"
          : cn(
              "cursor-pointer bg-bg-accent-subtle text-text-brand hover:bg-bg-accent",
              invalid ? "border-border-negative" : "border-border-default",
              "has-[input:checked]:border-bg-brand has-[input:checked]:bg-bg-brand has-[input:checked]:text-text-inverse",
            ),
      )}
    >
      <input type="radio" disabled={disabled} className="sr-only" {...props} />
      <span aria-hidden="true">{day}</span>
      <span className="sr-only">{srLabel}</span>
    </label>
  );
}

/** "Calendar day" state Unavailable (a day without free hours) or Empty (no day). */
export function CalendarDayStatic({ day }: { day?: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-10 shrink-0 items-center justify-center type-body-strong-s text-text-muted lg:size-12"
    >
      {day}
    </span>
  );
}

/* ---------- Time slot ---------- */

type TimeSlotProps = Omit<React.ComponentProps<"input">, "type"> & {
  time: string;
  invalid?: boolean;
  /** Extra text for screen readers, e.g. "zajęte". */
  srNote?: string;
};

/**
 * An hour as a pill (same family as Tag).
 * hover: lime bg · selected: brand bg · focus-visible: ring · error: red border ·
 * disabled (booked): grey, crossed out.
 */
export function TimeSlot({ time, invalid, disabled, srNote, ...props }: TimeSlotProps) {
  return (
    <label
      className={cn(
        "inline-flex h-11 min-w-[84px] items-center justify-center rounded-pill border px-s type-body-strong-s transition-colors",
        "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-border-default",
        disabled
          ? "cursor-not-allowed border-border-disabled bg-bg-disabled text-text-disabled line-through"
          : cn(
              "cursor-pointer bg-bg-surface text-text-brand hover:bg-bg-accent",
              invalid ? "border-border-negative" : "border-border-default",
              "has-[input:checked]:border-bg-brand has-[input:checked]:bg-bg-brand has-[input:checked]:text-text-inverse",
            ),
      )}
    >
      <input type="radio" disabled={disabled} className="sr-only" {...props} />
      {time}
      {srNote && <span className="sr-only">, {srNote}</span>}
    </label>
  );
}
