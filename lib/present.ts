import { addDays, formatLongDate, weekday } from "@/lib/domain/dates";
import { firstName } from "@/lib/config";

export function shortDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T12:00:00Z`));
}

export function monthDay(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    weekday: "short",
    timeZone: "UTC",
  }).format(new Date(`${iso}T12:00:00Z`));
}

export function greeting(name: string, now = new Date()) {
  const hour = now.getHours();
  const who = firstName(name);
  if (hour < 12) return `Good morning, ${who}.`;
  if (hour < 17) return `Good afternoon, ${who}.`;
  return `Good evening, ${who}.`;
}

export function shortGreeting(name: string, now = new Date()) {
  const hour = now.getHours();
  const who = firstName(name);
  if (hour < 12) return `Morning, ${who}.`;
  if (hour < 17) return `Afternoon, ${who}.`;
  return `Evening, ${who}.`;
}

export function dayWord(iso: string) {
  return new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "UTC" }).format(
    new Date(`${iso}T12:00:00Z`),
  );
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((part) => part[0]?.toUpperCase() ?? "").join("") || "FL";
}

export function unitNoun(label: string, count: number) {
  if (count === 1 && label.endsWith("s")) return label.slice(0, -1);
  return label;
}

export function lessonRows(day: {
  title: string;
  unitStart: number | null;
  unitEnd: number | null;
  unitLabel: string;
  targetUnits: number;
  isRest: boolean;
  minutes: number;
}) {
  if (day.isRest || day.unitStart === null || day.unitEnd === null || day.targetUnits < 1) {
    return [{ label: day.title, minutes: day.minutes }];
  }
  const count = day.unitEnd - day.unitStart + 1;
  if (count > 4) return [{ label: day.title, minutes: day.minutes }];
  const each = Math.max(1, Math.round(day.minutes / count));
  const noun = unitNoun(day.unitLabel, 1);
  const titled = noun.charAt(0).toUpperCase() + noun.slice(1);
  return Array.from({ length: count }, (_, index) => ({
    label: `${titled} ${day.unitStart! + index}`,
    minutes: index === count - 1 ? day.minutes - each * (count - 1) : each,
  }));
}

export function paceLine(endDate: string, status: "ahead" | "on" | "behind") {
  const when = shortDate(endDate);
  if (status === "ahead") return `Ahead. Finish line is ${when}.`;
  if (status === "behind") return `Behind. The line is still ${when}.`;
  return `On pace for ${when}.`;
}

export function weekRows(dates: string[]) {
  if (dates.length === 0) return [];
  const start = dates[0]!;
  const lead = (weekday(start) + 6) % 7;
  const cells: Array<string | null> = [...Array.from({ length: lead }, () => null), ...dates];
  while (cells.length % 7 !== 0) cells.push(null);
  const rows: Array<Array<string | null>> = [];
  for (let index = 0; index < cells.length; index += 7) rows.push(cells.slice(index, index + 7));
  return rows;
}

export function daysBetween(from: string, to: string) {
  const start = new Date(`${from}T12:00:00Z`).getTime();
  const end = new Date(`${to}T12:00:00Z`).getTime();
  return Math.round((end - start) / 86_400_000);
}

export function formatLong(iso: string) {
  return formatLongDate(iso);
}

export function reviewWindow(week: number) {
  return { start: (week - 1) * 7 + 1, end: week === 4 ? 28 : week * 7 };
}

export function nextDate(iso: string, days: number) {
  return addDays(iso, days);
}
