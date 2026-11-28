import { cn } from "@/lib/cn";

type PillProps = React.ComponentProps<"span">;

/** "Bez …" pill from the section „To nie jest plan dietetyczny”. */
export function Pill({ className, ...props }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill bg-bg-brand px-m py-xs type-title-l whitespace-nowrap text-text-inverse lg:px-[44px] lg:py-m",
        className,
      )}
      {...props}
    />
  );
}
