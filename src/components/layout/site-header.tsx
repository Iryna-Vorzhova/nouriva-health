"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { HLine, VLine } from "@/components/ui/grid-lines";
import { Icon } from "@/components/ui/icon";
import { NavLink } from "@/components/ui/nav-link";
import { cn } from "@/lib/cn";
import { contact, mainNav, routes } from "@/lib/site";
import { Logo } from "./logo";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** 20px row with the two side rails above the nav ("Marginez top" in Figma). */
function TopMargin() {
  return (
    <>
      <div className="mx-auto flex h-5 w-full max-w-[1440px] justify-between px-5">
        <VLine />
        <VLine />
      </div>
      <HLine />
    </>
  );
}

function HomeLink({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href={routes.home}
      onClick={onClick}
      aria-label="Nouriva Health — strona główna"
      className="block w-[123px] shrink-0"
    >
      <Logo />
    </Link>
  );
}

/**
 * Sticky nav bar (Figma "Nav bar", 81px) and the mobile menu
 * (Figma "Phone — PL · menu otwarte"). The menu is a modal <dialog>:
 * it traps focus, closes with Esc and locks the page scroll.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open / close the native dialog when the state changes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!menuOpen && dialog.open) {
      dialog.close();
    }
  }, [menuOpen]);

  // Links in the menu close it on click. Also close it when the screen gets wide.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const onChange = () => wide.matches && setMenuOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      data-grid-section=""
      suppressHydrationWarning
      className="sticky top-0 z-40 w-full bg-bg-page"
    >
      <TopMargin />

      <div className="mx-auto flex h-[59px] w-full max-w-[1440px] items-center gap-m px-5">
        <VLine />
        <HomeLink />
        <VLine className="hidden lg:block" />

        {/* Desktop links */}
        <nav aria-label="Główna" className="hidden h-full flex-1 items-center lg:flex">
          <ul className="flex items-center">
            {mainNav.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} active={isActive(pathname, item.href)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden h-full items-center justify-between gap-m lg:flex xl:w-[335px]">
          <VLine />
          <Button href={routes.booking} className="w-[206px]">
            Umów konsultację
          </Button>
          <VLine />
        </div>

        {/* Mobile menu button */}
        <div className="ml-auto flex h-full items-center gap-m lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex size-12 cursor-pointer items-center justify-center text-icon-primary"
          >
            <Icon name="menu" size={24} />
            <span className="sr-only">Otwórz menu</span>
          </button>
          <VLine />
        </div>
      </div>
      <HLine index={2} />

      {/* Mobile menu */}
      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => {
          setMenuOpen(false);
          document.documentElement.style.overflow = "";
        }}
        className="m-0 h-svh max-h-none w-full max-w-none bg-bg-page p-0 text-text-primary backdrop:bg-transparent lg:hidden"
      >
        <div className="flex h-full flex-col">
          <TopMargin />
          <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5">
            <div className="flex h-[59px] items-center gap-m">
              <VLine />
              <div className="flex-1">
                <HomeLink onClick={closeMenu} />
              </div>
              <button
                type="button"
                onClick={closeMenu}
                className="flex size-12 cursor-pointer items-center justify-center text-icon-primary"
              >
                <Icon name="plus" size={24} className="rotate-45" />
                <span className="sr-only">Zamknij menu</span>
              </button>
              <VLine />
            </div>

            <div className="flex flex-1">
              <VLine />
              <nav aria-label="Główna (mobile)" className="flex-1 pt-2xs pb-m">
                <ul>
                  {mainNav.map((item) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex w-full items-center border-b border-border-default px-m py-xs text-[14px] leading-5 font-medium uppercase transition-colors hover:bg-bg-accent",
                            active && "bg-bg-accent-subtle",
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <VLine />
            </div>

            <div className="flex">
              <VLine />
              <div className="flex flex-1 flex-col gap-s px-m py-[80px]">
                <p className="type-body-s text-text-brand">
                  <a
                    href={`mailto:${contact.email}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {contact.email}
                  </a>{" "}
                  · sesje tylko online
                </p>
                <Button href={routes.booking} onClick={closeMenu} className="w-full">
                  Umów konsultację
                </Button>
              </div>
              <VLine />
            </div>
          </div>
          <HLine />
        </div>
      </dialog>
    </header>
  );
}
