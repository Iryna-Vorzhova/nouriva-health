import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  /** Section title. Rendered as <h2> (or <h1> on a page hero). */
  title: React.ReactNode;
  as?: "h1" | "h2";
  /** Short text next to the title (Body Large, 420px on desktop). */
  lead?: React.ReactNode;
  eyebrow?: React.ReactNode;
  /** "light" for dark sections. */
  tone?: "dark" | "light";
  className?: string;
};

/**
 * "Tag line cell" from the mockups: H2 on the left, lead text on the right.
 * Wrap it in <GridRow> to get the side rails.
 */
export function SectionHeading({
  title,
  as = "h2",
  lead,
  eyebrow,
  tone = "dark",
  className,
}: SectionHeadingProps) {
  const Heading = as;
  return (
    <div
      data-grid-reveal=""
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-gap-5xl gap-y-s px-s py-l lg:gap-y-l lg:p-3xl",
        tone === "light" ? "text-text-inverse" : "text-text-primary",
        className,
      )}
    >
      <div className="flex min-w-[min(100%,280px)] flex-1 flex-col gap-s">
        {eyebrow && <p className="type-eyebrow">{eyebrow}</p>}
        <Heading className={as === "h1" ? "type-h1" : "type-h2"}>{title}</Heading>
      </div>
      {lead && <p className="w-full type-body-l lg:w-[420px]">{lead}</p>}
    </div>
  );
}
