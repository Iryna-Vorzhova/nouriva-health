import Image, { type StaticImageData } from "next/image";
import { Button, type ButtonVariant } from "@/components/ui/button";
import { HeroVideo } from "@/components/ui/hero-video";
import { GridRow, GridSection, HLine, PaddingRow, VLine } from "@/components/ui/grid-lines";

const heroSizes =
  "(min-width: 1440px) 1056px, (min-width: 1024px) calc(100vw - 424px), calc(100vw - 50px)";

type PageHeroProps = {
  /** Small line above the <h1> (H6 style, not a heading). */
  eyebrow: React.ReactNode;
  /** The only <h1> of the page. */
  title: React.ReactNode;
  /** B&W photo (static import). */
  image: StaticImageData;
  imageAlt: string;
  /** Text in the right column (Body Large). */
  text: React.ReactNode;
  cta?: { label: string; href: string; variant?: ButtonVariant };
  /** Load the photo with high priority (it is the LCP image). Default: true. */
  priority?: boolean;
  /** Optional looping video (mp4 in /public); the image is its poster. */
  video?: string;
};

/**
 * Hero of the subpages (Programy 2736:8031, O mnie 2747:11728): the same grid as the
 * Home hero — tag line with eyebrow + H1, then photo | 333px text column.
 */
export function PageHero({
  eyebrow,
  title,
  image,
  imageAlt,
  text,
  cta,
  priority = true,
  video,
}: PageHeroProps) {
  return (
    <GridSection>
      <GridRow index={1}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s uppercase lg:items-center lg:px-m lg:py-4xl lg:text-center"
        >
          <p className="type-h6 text-text-secondary">{eyebrow}</p>
          <h1 className="type-h1 text-text-primary">{title}</h1>
        </div>
      </GridRow>
      <HLine index={2} />

      <GridRow index={2}>
        <div className="grid lg:grid-cols-[1fr_auto_333px]">
          <div className="p-3xs">
            {video ? (
              <HeroVideo
                src={video}
                poster={image}
                alt={imageAlt}
                sizes={heroSizes}
                className="aspect-[340/268] w-full lg:aspect-[1056/790]"
              />
            ) : (
              <Image
                src={image}
                alt={imageAlt}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                sizes={heroSizes}
                className="aspect-[340/268] w-full rounded-xs object-cover lg:aspect-[1056/790]"
              />
            )}
          </div>
          <HLine index={3} className="lg:hidden" />
          <VLine index={3} className="hidden lg:block" />
          <div data-grid-reveal="" className="flex flex-col gap-3xl p-s lg:p-m">
            <div className="type-body-l text-text-primary">{text}</div>
            {cta && (
              <Button
                href={cta.href}
                variant={cta.variant ?? "secondary"}
                size="md"
                className="w-full"
              >
                {cta.label}
              </Button>
            )}
          </div>
        </div>
      </GridRow>
      <HLine index={4} />

      <div className="lg:hidden">
        <GridRow index={5} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={5} />
      </div>
    </GridSection>
  );
}
