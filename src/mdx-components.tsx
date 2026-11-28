import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Children, isValidElement } from "react";
import { NoticeCallout, QuizCallout } from "@/components/sections/articles/article-callouts";
import { headingId } from "@/lib/articles";
import { cn } from "@/lib/cn";

/** Plain text of MDX children (for heading ids). */
function textOf(children: React.ReactNode): string {
  return Children.toArray(children)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (isValidElement<{ children?: React.ReactNode }>(child))
        return textOf(child.props.children);
      return "";
    })
    .join("");
}

/*
 * Article body typography (Figma "Section article body" 2756:22669).
 * Blocks: 24px apart on mobile, 40px on desktop. In a block: heading → text 12/16px,
 * paragraphs and lists 16px apart, list items 8px apart.
 */
const block = "mt-s first:mt-0 [h2+&]:mt-xs lg:[h2+&]:mt-s [h3+&]:mt-2xs";

export const mdxComponents: MDXComponents = {
  h2: ({ children, className, ...props }) => (
    <h2
      id={headingId(textOf(children))}
      className={cn("mt-l type-h3 text-text-primary first:mt-0 lg:mt-3xl", className)}
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ className, ...props }) => (
    <h3 className={cn("mt-l type-h4 text-text-primary first:mt-0", className)} {...props} />
  ),
  p: ({ className, ...props }) => (
    <p className={cn(block, "type-body-l text-text-primary", className)} {...props} />
  ),
  ul: ({ className, ...props }) => (
    <ul
      className={cn(block, "list-disc pl-[30px] type-body-l text-text-primary", className)}
      {...props}
    />
  ),
  ol: ({ className, ...props }) => (
    <ol
      className={cn(
        block,
        "list-decimal pl-[30px] type-body-l text-text-primary marker:font-semibold",
        className,
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }) => (
    <li className={cn("mt-2xs first:mt-0 [&>p]:mt-0", className)} {...props} />
  ),
  strong: ({ className, ...props }) => (
    <strong className={cn("font-semibold", className)} {...props} />
  ),
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={cn(
        block,
        "border-l-2 border-border-default pl-l text-text-brand [&>p]:type-h4 [&>p]:text-text-brand",
        className,
      )}
      {...props}
    />
  ),
  a: ({ href = "", className, children, ...props }) => {
    const classes = cn(
      "text-text-brand underline decoration-border-grid underline-offset-4 transition-colors hover:decoration-border-default",
      className,
    );
    if (href.startsWith("/") || href.startsWith("#")) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  },
  QuizCallout,
  NoticeCallout,
};

/** Required by @next/mdx in the App Router. */
export function useMDXComponents(): MDXComponents {
  return mdxComponents;
}
