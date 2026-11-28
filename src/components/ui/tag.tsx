import { cn } from "@/lib/cn";

type TagProps = React.ComponentProps<"button"> & {
  active?: boolean;
};

/** Category chip (article filters). Active: filled brand. Default: outline. */
export function Tag({ active = false, className, ...props }: TagProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "inline-flex items-center rounded-pill border border-border-default px-s py-[7px] type-body-strong-s whitespace-nowrap transition-colors",
        active
          ? "bg-bg-brand text-text-inverse"
          : "bg-transparent text-text-brand hover:bg-bg-accent",
        className,
      )}
      {...props}
    />
  );
}
