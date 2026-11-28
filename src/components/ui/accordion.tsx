"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { PlusToggle } from "./plus-toggle";

export type AccordionItem = {
  question: string;
  /** One paragraph (text or JSX with links) or several paragraphs. */
  answer: React.ReactNode | string[];
};

type AccordionProps = {
  items: AccordionItem[];
  /** Index of the item that is open at the start. Figma: the first one. */
  defaultOpen?: number | null;
  /** Heading level of the questions. In a section with an <h2> this is h3. */
  headingLevel?: "h3" | "h4";
  /**
   * "dark" (UI KIT): closed items are brand green. "light" (Home FAQ):
   * all items on the surface colour, closed toggle is a filled brand circle.
   */
  tone?: "dark" | "light";
  className?: string;
};

/** FAQ accordion. Each question is a <button> inside a heading. One item is open at a time. */
export function Accordion({
  items,
  defaultOpen = 0,
  headingLevel = "h3",
  tone = "dark",
  className,
}: AccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();
  const Heading = headingLevel;

  return (
    <div className={cn("flex flex-col gap-2.5 p-3xs", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        const paragraphs: React.ReactNode[] = Array.isArray(item.answer)
          ? item.answer
          : [item.answer];
        return (
          <div
            key={item.question}
            className={cn(
              "rounded-xs border border-border-accent transition-colors duration-300",
              tone === "light" || isOpen ? "bg-bg-surface" : "bg-bg-brand",
            )}
          >
            <Heading>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group/toggle flex w-full cursor-pointer items-center gap-2.5 rounded-m p-m text-left"
              >
                <span
                  className={cn(
                    "flex-1 type-h4 transition-colors duration-300",
                    isOpen || tone === "light" ? "text-text-primary" : "text-text-inverse",
                  )}
                >
                  {item.question}
                </span>
                <PlusToggle open={isOpen} tone={tone === "light" ? "filled" : "light"} />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div
                  className={cn(
                    "flex flex-col gap-[18px] py-m pr-s pl-m lg:pr-[62px] type-body-l text-text-primary transition-opacity duration-300",
                    isOpen ? "opacity-100" : "opacity-0",
                  )}
                >
                  {paragraphs.map((p, index) => (
                    <p key={index}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
