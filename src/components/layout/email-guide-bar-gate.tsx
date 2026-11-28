"use client";

import { usePathname } from "next/navigation";
import { routes } from "@/lib/site";
import { EmailGuideBar } from "./email-guide-bar";

/** Pages without the mail guide bar (their Figma frames do not have it). */
const hiddenOn: string[] = [routes.guideThanks, routes.quizThanks, routes.bookingConfirmation];

/** Renders the mail guide bar on every page except the thank-you pages. */
export function EmailGuideBarGate() {
  const pathname = usePathname();
  if (hiddenOn.includes(pathname)) return null;
  return <EmailGuideBar />;
}
