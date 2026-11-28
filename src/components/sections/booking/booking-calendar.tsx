"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { bookingMonths, bookingSlots, bookingTimeZoneLabel, freeSlots } from "./booking-slots";
import { formatLongDate } from "./booking-types";
import {
  CalendarDay,
  CalendarDayStatic,
  ChoiceGroup,
  FieldError,
  TimeSlot,
} from "./booking-fields";

const weekdays = ["PN", "WT", "ŚR", "CZ", "PT", "SO", "ND"];

const monthName = new Intl.DateTimeFormat("pl-PL", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

type BookingCalendarProps = {
  date: string;
  time: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
  dateError?: string;
  timeError?: string;
  dateErrorId: string;
  timeErrorId: string;
  dateId: string;
  timeId: string;
};

/**
 * "Booking calendar" (Figma 2763:3914): month grid with free days, then the free hours
 * of the chosen day. Days and hours are native radio groups (arrow keys move between
 * free days / hours). Availability: `booking-slots.ts` (mock).
 */
export function BookingCalendar({
  date,
  time,
  onDateChange,
  onTimeChange,
  dateError,
  timeError,
  dateErrorId,
  timeErrorId,
  dateId,
  timeId,
}: BookingCalendarProps) {
  const months = bookingMonths();
  const [monthIndex, setMonthIndex] = useState(() => {
    const i = months.indexOf(date.slice(0, 7));
    return i >= 0 ? i : 0;
  });
  const month = months[monthIndex] ?? months[0];
  const [year, monthNumber] = month.split("-").map(Number);
  const weeks = monthWeeks(year, monthNumber);
  const title = capitalize(monthName.format(new Date(Date.UTC(year, monthNumber - 1, 1))));
  const firstSelectable = weeks
    .flat()
    .find((d) => d && freeSlots(isoDate(year, monthNumber, d)).length > 0);

  const slots = date ? (bookingSlots[date] ?? []) : [];

  return (
    <div className="flex flex-col gap-s">
      <ChoiceGroup
        legend="Wybierz datę i godzinę"
        legendClassName="type-h5 text-text-primary"
        error={dateError}
        errorId={dateErrorId}
      >
        {/* Month + arrows */}
        <div className="flex items-center justify-between">
          <p className="type-body-strong text-text-primary" aria-live="polite">
            {title}
          </p>
          <div className="flex items-center gap-3xs text-text-brand">
            <MonthButton
              label="Poprzedni miesiąc"
              disabled={monthIndex === 0}
              onClick={() => setMonthIndex((i) => Math.max(0, i - 1))}
            >
              ‹
            </MonthButton>
            <MonthButton
              label="Następny miesiąc"
              disabled={monthIndex >= months.length - 1}
              onClick={() => setMonthIndex((i) => Math.min(months.length - 1, i + 1))}
            >
              ›
            </MonthButton>
          </div>
        </div>

        {/* Grid: weekday row + weeks. Rows use justify-between like the Figma frame. */}
        <div className="flex flex-col gap-2xs">
          <div aria-hidden="true" className="flex justify-between gap-2xs">
            {weekdays.map((d) => (
              <span key={d} className="w-10 text-center type-overline text-text-secondary lg:w-12">
                {d}
              </span>
            ))}
          </div>
          {weeks.map((week, w) => (
            <div key={w} className="flex justify-between gap-2xs">
              {week.map((day, i) => {
                if (!day) return <CalendarDayStatic key={`e${i}`} />;
                const iso = isoDate(year, monthNumber, day);
                const daySlots = bookingSlots[iso];
                if (!daySlots) return <CalendarDayStatic key={iso} day={day} />;
                const full = freeSlots(iso).length === 0;
                return (
                  <CalendarDay
                    key={iso}
                    id={day === firstSelectable ? dateId : undefined}
                    name="date"
                    value={iso}
                    day={day}
                    srLabel={
                      full ? `${formatLongDate(iso)}, brak wolnych godzin` : formatLongDate(iso)
                    }
                    checked={date === iso}
                    disabled={full}
                    invalid={Boolean(dateError)}
                    onChange={() => onDateChange(iso)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </ChoiceGroup>

      {/* Hours of the chosen day */}
      {date ? (
        <ChoiceGroup
          legend={
            <>
              Wolne godziny <span className="sr-only">— </span>
              <span className="font-normal text-text-secondary normal-case">
                {formatLongDate(date)}
              </span>
            </>
          }
          legendClassName="flex flex-wrap gap-x-2xs type-body-strong text-text-primary"
          error={timeError}
          errorId={timeErrorId}
          className="gap-2xs"
        >
          <div className="flex flex-wrap gap-2xs">
            {slots.map((slot, i) => (
              <TimeSlot
                key={slot.time}
                id={i === slots.findIndex((s) => s.available) ? timeId : undefined}
                name="time"
                value={slot.time}
                time={slot.time}
                checked={time === slot.time}
                disabled={!slot.available}
                srNote={slot.available ? undefined : "zajęte"}
                invalid={Boolean(timeError)}
                onChange={() => onTimeChange(slot.time)}
              />
            ))}
          </div>
        </ChoiceGroup>
      ) : (
        <FieldError id={timeErrorId}>{timeError}</FieldError>
      )}

      <p className="type-caption text-text-secondary">{bookingTimeZoneLabel}</p>
      <p className="type-caption text-text-secondary">
        Po wyborze terminu: imię, e-mail, telefon · zgoda na przetwarzanie danych (RODO) ·
        akceptacja Regulaminu
      </p>
    </div>
  );
}

function MonthButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-pill type-body-strong transition-colors",
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:bg-bg-accent",
      )}
    >
      <span aria-hidden="true">{children}</span>
    </button>
  );
}

function isoDate(year: number, month: number, day: number) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** Weeks of a month, Monday first. Empty cells are null. */
function monthWeeks(year: number, month: number) {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const offset = (first.getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (number | null)[] = [
    ...Array<null>(offset).fill(null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
