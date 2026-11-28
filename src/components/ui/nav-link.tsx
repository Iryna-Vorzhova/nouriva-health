import Link from "next/link";
import { cn } from "@/lib/cn";

type NavLinkProps = Omit<React.ComponentProps<typeof Link>, "className"> & {
  active?: boolean;
  className?: string;
};

/** Nav link from the UI KIT. Hover: a 28px lime circle grows behind the start of the label. */
export function NavLink({ active, className, children, ...props }: NavLinkProps) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={cn(
        "group/nav relative isolate inline-flex items-center justify-center px-m py-xs type-navi text-text-primary transition-colors hover:text-text-brand aria-[current=page]:text-text-brand",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-[14px] -z-10 size-7 -translate-y-1/2 scale-[0.036] rounded-pill bg-bg-accent opacity-0 transition-[transform,opacity] duration-300 group-hover/nav:scale-100 group-hover/nav:opacity-100 group-aria-[current=page]/nav:scale-100 group-aria-[current=page]/nav:opacity-100"
      />
      {children}
    </Link>
  );
}
