import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/site";
import avatar from "../../../../public/images/articles/author-liana.webp";
import { articleBoxSpacing } from "./article-callouts";
import { ARTICLE_AUTHOR } from "./article-header";

const links = [
  { label: "Przeczytaj moją historię →", href: routes.about },
  { label: "Umów konsultację →", href: routes.booking },
];

/** "Author box" under the article (2755:1141). Desktop: photo | text. Mobile: stacked. */
export function AuthorBox() {
  return (
    <aside
      aria-label="O autorce"
      className={cn(
        "flex flex-col items-start gap-l rounded-s border border-border-grid bg-bg-surface p-l lg:flex-row",
        articleBoxSpacing,
      )}
    >
      <Image
        src={avatar}
        alt={ARTICLE_AUTHOR}
        width={64}
        height={64}
        className="size-16 shrink-0 rounded-pill object-cover"
      />
      <div className="flex flex-col gap-2xs">
        <p className="type-h5 text-text-primary">{ARTICLE_AUTHOR}</p>
        <p className="type-caption text-text-secondary">
          Dietetyczka kliniczna i psychodietetyczka
        </p>
        <p className="type-body text-text-primary">
          Pomagam wyrwać się z błędnego koła diet i zbudować spokojną relację z jedzeniem. Sama
          przeszłam tę drogę.
        </p>
        <ul className="flex flex-col gap-l lg:flex-row">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="type-body-strong text-text-brand underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
