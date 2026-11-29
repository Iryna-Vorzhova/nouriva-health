import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

export type ButtonVariant = "primary" | "accent" | "secondary" | "tertiary";
export type ButtonSize = "md" | "lg" | "xl";

const base =
  "group/button relative isolate inline-flex items-center justify-center gap-2xs overflow-hidden rounded-xl type-button whitespace-nowrap transition-colors duration-300 " +
  "disabled:pointer-events-none aria-disabled:pointer-events-none";

const variants: Record<ButtonVariant, string> = {
  // Figma "Book consultation button" — Primary
  primary:
    "bg-bg-brand text-text-inverse hover:text-text-brand focus-visible:text-text-brand active:text-text-brand",
  // Lime button: the only full lime CTA is „Umów konsultację”.
  accent: "bg-button-accent text-text-on-accent",
  // Secondary: outline
  secondary: "border border-border-default bg-bg-surface text-text-brand",
  // Tetriary: text only
  tertiary: "bg-transparent text-text-brand",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-m",
  lg: "h-12 px-m",
  xl: "h-14 px-l",
};

const disabledStyle =
  "bg-bg-placeholder text-text-disabled border-transparent hover:text-text-disabled";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Arrow icon after the label. Default: true. */
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = CommonProps & { href: string; disabled?: never } & Omit<
    React.ComponentProps<typeof Link>,
    "className" | "children" | "href"
  >;

type ButtonAsButton = CommonProps & { href?: undefined } & Omit<
    React.ComponentProps<"button">,
    "className" | "children"
  >;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/**
 * Button from the Figma UI KIT ("Book consultation button").
 * Hover: a lime circle fills the button from the left. Pressed: darker lime.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "lg", arrow = true, className, children } = props;
  const isDisabled = "disabled" in props && props.disabled;

  const classes = cn(
    base,
    sizes[size],
    variant !== "primary" && arrow && "pl-l pr-m",
    isDisabled ? disabledStyle : variants[variant],
    className,
  );

  const content = (
    <>
      {!isDisabled && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-1/2 left-0 -z-10 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-pill transition-transform duration-500 ease-out",
            "group-hover/button:scale-100 group-focus-visible/button:scale-100 group-active/button:scale-100",
            variant === "accent"
              ? "bg-button-accent-hover"
              : "bg-bg-accent group-active/button:bg-button-accent-hover",
          )}
        />
      )}
      <span>{children}</span>
      {arrow && <Icon name="arrow-right" />}
    </>
  );

  const rest = withoutCommonProps(props);

  if (props.href !== undefined) {
    return (
      <Link className={classes} {...(rest as Omit<ButtonAsLink, keyof CommonProps>)}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(rest as Omit<ButtonAsButton, keyof CommonProps>)}
    >
      {content}
    </button>
  );
}

const commonKeys = new Set<string>(["variant", "size", "arrow", "className", "children"]);

/** Props for the DOM element: everything except the Button's own props. */
function withoutCommonProps(props: ButtonProps) {
  return Object.fromEntries(Object.entries(props).filter(([key]) => !commonKeys.has(key)));
}
