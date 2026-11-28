/**
 * Mock availability for the booking calendar.
 *
 * TODO: real availability comes from the booking provider (Cal.com or Calendly — to be decided).
 * Replace this file with data from the provider; keep the same shape so the form does not change.
 *
 * Free days are from Figma (Booking calendar 2763:3914: December 2026, days 1–3, 8–10, 15–17, 22).
 * The hours are not in Figma: they are placeholder values.
 */

export type BookingSlot = {
  /** HH:MM, Europe/Warsaw. */
  time: string;
  /** false = already booked (shown, but disabled). */
  available: boolean;
};

export const bookingTimeZone = "Europe/Warsaw";
export const bookingTimeZoneLabel = "Strefa czasowa: Europa/Warszawa (CET)";

const hours = (...times: string[]): BookingSlot[] =>
  times.map((entry) => ({
    time: entry.replace("!", ""),
    available: !entry.endsWith("!"),
  }));

/** Key: ISO date (YYYY-MM-DD). A "!" after an hour marks it as booked. */
export const bookingSlots: Record<string, BookingSlot[]> = {
  "2026-12-01": hours("09:00", "11:00", "14:00!", "17:00"),
  "2026-12-02": hours("10:00", "12:00", "16:00"),
  "2026-12-03": hours("09:00!", "13:00", "18:00"),
  "2026-12-08": hours("09:00", "11:00", "15:00", "17:00!"),
  "2026-12-09": hours("10:00", "14:00", "18:00"),
  "2026-12-10": hours("09:00", "12:00!", "16:00"),
  "2026-12-15": hours("11:00", "13:00", "17:00"),
  "2026-12-16": hours("09:00", "14:00", "18:00!"),
  "2026-12-17": hours("10:00", "12:00", "15:00"),
  "2026-12-22": hours("09:00", "11:00"),
};

/** Free slots of a day (at least one free hour = the day is selectable). */
export function freeSlots(iso: string) {
  return (bookingSlots[iso] ?? []).filter((slot) => slot.available);
}

/** Months (YYYY-MM) that have at least one slot, in order. */
export function bookingMonths() {
  return [...new Set(Object.keys(bookingSlots).map((iso) => iso.slice(0, 7)))].sort();
}
