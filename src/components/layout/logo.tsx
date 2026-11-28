/* eslint-disable @next/next/no-img-element -- small SVG logo files, no need for next/image */
import { cn } from "@/lib/cn";

type LogoProps = {
  /** "dark" = nav (ink), "light" = footer (warm white). */
  tone?: "dark" | "light";
  className?: string;
};

/**
 * "NOURIVA HEALTH" logo from Figma: two SVG files side by side.
 * Widths are proportional (Nouriva 53.2%, gap 3.8%, Health 43.0%),
 * so the logo scales with the width of the wrapper.
 */
export function Logo({ tone = "dark", className }: LogoProps) {
  const suffix = tone === "light" ? "-footer" : "";
  return (
    <span className={cn("flex items-start justify-between", className)}>
      <img
        src={`/images/logo/nouriva${suffix}.svg`}
        alt=""
        width={65.43}
        height={20.25}
        className="h-auto w-[53.2%]"
      />
      <img
        src={`/images/logo/health${suffix}.svg`}
        alt=""
        width={52.93}
        height={19.83}
        className="mt-[0.17%] h-auto w-[43%]"
      />
    </span>
  );
}
