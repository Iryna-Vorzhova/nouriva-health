import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/site";

/** Space above and below a box in the article body (block gap: 24 mobile, 40 desktop). */
export const articleBoxSpacing = "mt-l lg:mt-3xl";

type QuizCalloutProps = {
  title?: React.ReactNode;
  text?: React.ReactNode;
};

/**
 * "Article callout", Type=Quiz (2755:1073). Used in MDX as <QuizCallout />.
 * Desktop: text and button in a row. Mobile: stacked, full-width button.
 */
export function QuizCallout({
  title = "Rozpoznajesz u siebie ten schemat?",
  text = "8 pytań, 2 minuty, wynik od razu — bez podawania e-maila.",
}: QuizCalloutProps) {
  return (
    <aside
      className={cn(
        "flex flex-col gap-s rounded-s border border-border-default bg-bg-accent-subtle p-l lg:flex-row lg:items-center",
        articleBoxSpacing,
      )}
    >
      <div className="flex flex-col gap-3xs lg:flex-1">
        <p className="type-h5 text-text-primary">{title}</p>
        <p className="type-caption text-text-secondary">{text}</p>
      </div>
      <Button href={routes.quiz} variant="primary" size="lg" className="w-full lg:w-auto">
        Zrób quiz
      </Button>
    </aside>
  );
}

type NoticeCalloutProps = {
  title?: React.ReactNode;
  children: React.ReactNode;
  /** Link at the end. Default: „Gdzie szukać pomocy →”. Pass null to hide it. */
  link?: { label: string; href: string } | null;
};

/** "Article callout", Type=Notice („Ważne”). Used in MDX as <NoticeCallout>…</NoticeCallout>. */
export function NoticeCallout({
  title = "Ważne",
  children,
  link = { label: "Gdzie szukać pomocy →", href: routes.help },
}: NoticeCalloutProps) {
  return (
    <aside
      className={cn(
        "flex flex-col gap-s rounded-s border-l-4 border-border-accent bg-bg-inverse p-l",
        articleBoxSpacing,
      )}
    >
      <p className="type-eyebrow text-text-accent">{title}</p>
      {/* MDX wraps the text in <p>; its style comes from the parent here. */}
      <div className="type-body text-text-inverse [&_a]:text-text-inverse [&_a]:decoration-border-grid [&_a:hover]:text-text-accent [&_p]:m-0 [&_p]:type-body [&_p]:text-text-inverse">
        {children}
      </div>
      {link && (
        <Link
          href={link.href}
          className="self-start type-body-strong text-text-accent underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
        >
          {link.label}
        </Link>
      )}
    </aside>
  );
}
