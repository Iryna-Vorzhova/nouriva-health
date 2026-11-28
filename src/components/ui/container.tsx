import { cn } from "@/lib/cn";

type ContainerProps<T extends React.ElementType> = {
  as?: T;
} & React.ComponentProps<T>;

/** Page container from the grid note: max-width 1440px, padding-inline 20px. */
export function Container<T extends React.ElementType = "div">({
  as,
  className,
  ...props
}: ContainerProps<T>) {
  const Tag = as ?? "div";
  return <Tag className={cn("mx-auto w-full max-w-[1440px] px-5", className)} {...props} />;
}
