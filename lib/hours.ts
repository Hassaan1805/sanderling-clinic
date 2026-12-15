import { siteConfig } from "@/config/site";
import type { DayOfWeek, OpeningHours, Time } from "@/config/types";

const dayOrder: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/** Localized short weekday name ("Mon"). 1 Jan 2024 was a Monday. */
function shortDay(day: DayOfWeek) {
  const date = new Date(Date.UTC(2024, 0, 1 + dayOrder.indexOf(day)));
  return new Intl.DateTimeFormat(siteConfig.locale, { weekday: "short", timeZone: "UTC" }).format(
    date,
  );
}

/** Localized time ("9:00 am") from "09:00". */
export function formatTime(time: Time) {
  const [hours, minutes] = time.split(":").map(Number);
  return new Intl.DateTimeFormat(siteConfig.locale, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2024, 0, 1, hours, minutes)));
}

export type HoursRow = {
  /** "Mon – Thu" or "Fri" */
  days: string;
  /** Empty = closed. Each entry: "9:00 am – 9:00 pm" */
  times: string[];
};

/** Group consecutive days with identical hours: "Mon – Thu  9:00 am – 9:00 pm". */
export function groupOpeningHours(hours: OpeningHours = siteConfig.hours): HoursRow[] {
  const sorted = [...hours].sort((a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day));
  const rows: { first: DayOfWeek; last: DayOfWeek; key: string; times: string[] }[] = [];

  for (const entry of sorted) {
    const times = entry.intervals.map(
      (interval) => `${formatTime(interval.opens)} – ${formatTime(interval.closes)}`,
    );
    const key = times.join("|");
    const previous = rows.at(-1);
    const isNextDay =
      previous && dayOrder.indexOf(entry.day) === dayOrder.indexOf(previous.last) + 1;

    if (previous && isNextDay && previous.key === key) {
      previous.last = entry.day;
    } else {
      rows.push({ first: entry.day, last: entry.day, key, times });
    }
  }

  return rows.map((row) => ({
    days:
      row.first === row.last
        ? shortDay(row.first)
        : `${shortDay(row.first)} – ${shortDay(row.last)}`,
    times: row.times,
  }));
}
