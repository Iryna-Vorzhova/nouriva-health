import { cn } from "@/lib/cn";

/** "Card problem" from the UI KIT: brand panel used in the problem section. */
function Card({ className, ...props }: React.ComponentProps<"article">) {
  return (
    <article
      className={cn(
        "flex flex-col items-start gap-s bg-bg-brand px-s py-l text-text-inverse lg:gap-l lg:px-xl lg:py-2xl",
        className,
      )}
      {...props}
    />
  );
}

/** Number like "/01/" (Label style, lime). */
function CardNumber({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("type-label text-text-accent", className)} {...props} />;
}

/** Quote in H3 style. It is a <blockquote> (Figma annotation). */
function CardQuote({ className, children, ...props }: React.ComponentProps<"blockquote">) {
  return (
    <blockquote className={cn("type-h3 text-text-inverse", className)} {...props}>
      <p>{children}</p>
    </blockquote>
  );
}

/** Title: an <h3> with the Eyebrow style (Figma annotation: "<h3> (styl H6)"). */
function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("type-eyebrow text-text-accent lg:mt-2xs", className)} {...props} />;
}

function CardText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("type-body text-text-inverse", className)} {...props} />;
}

export { Card, CardNumber, CardQuote, CardTitle, CardText };
