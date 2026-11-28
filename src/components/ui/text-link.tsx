import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

type TextLinkProps = Omit<React.ComponentProps<typeof Link>, "className"> & {
  /** Arrow icon after the text. */
  arrow?: boolean;
  /** "dark" for light backgrounds, "light" for dark backgrounds. */
  tone?: "dark" | "light";
  className?: string;
};

/** Text link (CTA level 2/3 in the "drabina" note: quiz link, "Zobacz wszystkie programy"). */
export function TextLink({
  arrow = false,
  tone = "dark",
  className,
  children,
  ...props
}: TextLinkProps) {
  return (
    <Link
      className={cn(
        "group/link inline-flex items-center gap-2xs type-body-strong underline decoration-1 underline-offset-4 transition-colors",
        tone === "dark"
          ? "text-text-brand decoration-border-grid hover:decoration-border-default"
          : "text-text-inverse decoration-border-grid hover:text-text-accent hover:decoration-border-accent",
        className,
      )}
      {...props}
    >
      {children}
      {arrow && (
        <Icon
          name="arrow-right"
          className="transition-transform duration-300 group-hover/link:translate-x-1"
        />
      )}
    </Link>
  );
}
