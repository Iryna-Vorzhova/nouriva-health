import { EmailGuideBarGate } from "@/components/layout/email-guide-bar-gate";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

/** Layout of the public pages: nav, page content, mail guide bar (not on thank-you pages) and footer. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#tresc"
        className="sr-only z-50 rounded-xs bg-bg-accent px-s py-2xs type-body-strong focus:not-sr-only focus:fixed focus:top-2xs focus:left-2xs"
      >
        Przejdź do treści
      </a>
      <SiteHeader />
      <main id="tresc" className="flex-1">
        {children}
      </main>
      <EmailGuideBarGate />
      <SiteFooter />
    </>
  );
}
