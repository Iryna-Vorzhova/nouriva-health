import { cn } from "@/lib/cn";

type LineProps = {
  /** Order in the draw sequence of the section (stagger 80 ms). */
  index?: number;
  className?: string;
};

/** Horizontal grid line, 1px, colour --color-border-grid. Draws with scaleX. */
export function HLine({ index = 0, className }: LineProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("gridline-h", className)}
      style={{ "--i": index } as React.CSSProperties}
    />
  );
}

/** Vertical grid line, 1px. Fills the height of its parent. Draws with scaleY. */
export function VLine({ index = 1, className }: LineProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("gridline-v self-stretch", className)}
      style={{ "--i": index } as React.CSSProperties}
    />
  );
}

type GridSectionProps = React.ComponentProps<"section"> & {
  /** Classes for the inner 1400px wrapper (the grid). */
  wrapperClassName?: string;
};

/**
 * A page section on the grid. The lines inside draw when the section
 * enters the viewport (see GridAnimator).
 */
export function GridSection({ className, wrapperClassName, children, ...props }: GridSectionProps) {
  return (
    <section
      data-grid-section=""
      suppressHydrationWarning
      className={cn("w-full", className)}
      {...props}
    >
      <div className={cn("mx-auto w-full max-w-[1440px] px-5", wrapperClassName)}>{children}</div>
    </section>
  );
}

type GridRowProps = React.ComponentProps<"div"> & {
  /** Draw order of the side rails. */
  index?: number;
};

/** A row with the left and right side rails (Vline). */
export function GridRow({ className, children, index = 1, ...props }: GridRowProps) {
  return (
    <div className="flex w-full" {...props}>
      <VLine index={index} />
      <div className={cn("min-w-0 flex-1", className)}>{children}</div>
      <VLine index={index} />
    </div>
  );
}

/** Empty 78px row with side rails ("Pading L" in Figma). */
export function PaddingRow({ index = 1 }: { index?: number }) {
  return <GridRow index={index} className="h-row" aria-hidden="true" />;
}
