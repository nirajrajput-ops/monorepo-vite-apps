export function formatDate(value: Date | string | number, locale = "en-US"): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(value));
}

/** True if the date falls in the current calendar week (Monday to Sunday). */
export function isInCurrentWeek(value: Date | string | number, now: Date = new Date()): boolean {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  const date = new Date(value);
  return date >= start && date < end;
}
