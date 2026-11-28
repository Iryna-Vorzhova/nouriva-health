"use client";

import { Button } from "@/components/ui/button";
import { bookingTimeZone } from "./booking-slots";

type AddToCalendarProps = {
  /** Program name (event title). */
  title?: string;
  date?: string;
  time?: string;
  /** Length of the session in minutes. The first session is up to 90 minutes. */
  minutes?: number;
  className?: string;
};

/**
 * „Dodaj do kalendarza”: downloads an .ics file made in the browser.
 * Without a valid date and time (no query string) the button is disabled.
 * TODO (Phase 6): use the event from the booking provider (it has the meeting link).
 */
export function AddToCalendar({ title, date, time, minutes = 90, className }: AddToCalendarProps) {
  const ready = Boolean(date && time);

  function download() {
    if (!date || !time) return;
    const ics = buildIcs({ title: title ?? "Konsultacja", date, time, minutes });
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "nouriva-health-konsultacja.ics";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <Button variant="primary" size="lg" onClick={download} disabled={!ready} className={className}>
      Dodaj do kalendarza
    </Button>
  );
}

/** UTC offset of Europe/Warsaw (in minutes) at a given moment. */
function warsawOffset(utcMs: number) {
  const name = new Intl.DateTimeFormat("en-US", {
    timeZone: bookingTimeZone,
    timeZoneName: "longOffset",
  })
    .formatToParts(new Date(utcMs))
    .find((part) => part.type === "timeZoneName")?.value;
  const match = name?.match(/GMT([+-])(\d{2}):(\d{2})/);
  if (!match) return 60;
  const sign = match[1] === "-" ? -1 : 1;
  return sign * (Number(match[2]) * 60 + Number(match[3]));
}

function toIcsUtc(ms: number) {
  return new Date(ms)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

function buildIcs({
  title,
  date,
  time,
  minutes,
}: {
  title: string;
  date: string;
  time: string;
  minutes: number;
}) {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  const wallClock = Date.UTC(y, m - 1, d, hh, mm);
  const start = wallClock - warsawOffset(wallClock) * 60_000;
  const end = start + minutes * 60_000;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nouriva Health//Rezerwacja//PL",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${start}-${date}@nourivahealth.com`,
    `DTSTAMP:${toIcsUtc(Date.now())}`,
    `DTSTART:${toIcsUtc(start)}`,
    `DTEND:${toIcsUtc(end)}`,
    `SUMMARY:${title} — Nouriva Health`,
    "DESCRIPTION:Sesja online (Zoom lub Google Meet). Link do spotkania jest w mailu z potwierdzeniem.",
    "LOCATION:Online",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
