// Date helpers. Dates are stored as local 'YYYY-MM-DD' strings, times as 'HH:MM'.

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const pad = (n: number) => String(n).padStart(2, '0');

export function toISO(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export function fromISO(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function today(): string {
  return toISO(new Date());
}
export function addDays(iso: string, n: number): string {
  const d = fromISO(iso);
  d.setDate(d.getDate() + n);
  return toISO(d);
}
export function addMonths(iso: string, n: number, dayOfMonth?: number): string {
  const d = fromISO(iso);
  const want = dayOfMonth ?? d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + n);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(want, last));
  return toISO(d);
}
export function diffDays(a: string, b: string): number {
  return Math.round((fromISO(a).getTime() - fromISO(b).getTime()) / 86400000);
}
export function weekday(iso: string): number {
  return fromISO(iso).getDay();
}
/** Start of the week containing iso, given the first day of the week (0 = Sunday). */
export function startOfWeek(iso: string, first: number): string {
  const wd = weekday(iso);
  return addDays(iso, -((wd - first + 7) % 7));
}

/** Human label used in task meta: Today, Tomorrow, Monday, 12 Dec, 12 Dec 2027. */
export function formatDue(iso: string, time?: string | null): string {
  const t = today();
  const diff = diffDays(iso, t);
  let label: string;
  if (diff === 0) label = 'Today';
  else if (diff === 1) label = 'Tomorrow';
  else if (diff === -1) label = 'Yesterday';
  else if (diff > 1 && diff < 7) label = DAY_NAMES[weekday(iso)];
  else {
    const d = fromISO(iso);
    label = `${d.getDate()} ${MONTH_NAMES[d.getMonth()].slice(0, 3)}`;
    if (d.getFullYear() !== new Date().getFullYear()) label += ` ${d.getFullYear()}`;
  }
  return time ? `${label} ${formatTime(time)}` : label;
}
export function formatTime(t: string): string {
  const [h, m] = t.split(':').map(Number);
  const ap = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${pad(m)} ${ap}` : `${h12} ${ap}`;
}
export function formatLongDate(iso: string): string {
  const d = fromISO(iso);
  return `${DAY_NAMES[d.getDay()]}, ${d.getDate()} ${MONTH_NAMES[d.getMonth()]}`;
}
export function formatDuration(min: number): string {
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}
export function dueDateTime(date: string, time?: string | null): Date {
  const d = fromISO(date);
  if (time) {
    const [h, m] = time.split(':').map(Number);
    d.setHours(h, m, 0, 0);
  } else d.setHours(9, 0, 0, 0);
  return d;
}
