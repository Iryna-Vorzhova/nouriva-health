import { cn } from "@/lib/cn";

export const icons = {
  "arrow-right": "/images/icons/arrow-right.svg",
  envelope: "/images/icons/envelope.svg",
  clock: "/images/icons/clock.svg",
  laptop: "/images/icons/laptop.svg",
  phone: "/images/icons/phone.svg",
  menu: "/images/icons/menu.svg",
  plus: "/images/icons/plus.svg",
  check: "/images/icons/check.svg",
} as const;

export type IconName = keyof typeof icons;

type IconProps = {
  name: IconName;
  /** Size in px. Figma: 20 (UI icons), 16 (plus, check), 24 (menu). */
  size?: number;
  className?: string;
};

/**
 * Figma icon, coloured with `currentColor`.
 * The SVG file is used as a CSS mask, so the asset stays unchanged.
 */
export function Icon({ name, size = 20, className }: IconProps) {
  const url = `url(${icons[name]})`;
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block shrink-0 bg-current", className)}
      style={{
        width: size,
        height: size,
        maskImage: url,
        WebkitMaskImage: url,
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  );
}
