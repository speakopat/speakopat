// Recurring dates: "every day", "every 3 days", "every mon, fri", "every weekday",
// "every 2 weeks", "every month", "every 15th", "every year", "every! 2 days" (from completion).
import { addDays, addMonths, fromISO, today, weekday } from './dates';

export interface Rule {
  unit: 'day' | 'week' | 'month' | 'year';
  interval: number;
  weekdays?: number[];
  monthDay?: number;
  fromCompletion: boolean;
}

const WD: Record<string, number> = {
  sun: 0, sunday: 0, mon: 1, monday: 1, tue: 2, tues: 2, tuesday: 2, wed: 3, wednesday: 3,
  thu: 4, thur: 4, thurs: 4, thursday: 4, fri: 5, friday: 5, sat: 6, saturday: 6,
};

export function parseRule(text: string): Rule | null {
  let s = text.trim().toLowerCase();
  const shorthand: Record<string, string> = { daily: 'every day', weekly: 'every week', monthly: 'every month', yearly: 'every year', annually: 'every year' };
  if (shorthand[s]) s = shorthand[s];
  const m = /^every(!)?\s+(.*)$/.exec(s);
  if (!m) return null;
  const fromCompletion = !!m[1];
  let rest = m[2].replace(/\s+(at|@)\s+.*$/, '').replace(/\s+\d{1,2}(:\d{2})?\s*(am|pm)$/, '').trim();
  rest = rest.replace(/^other\s+/, '2 ');
  if (rest === 'weekday' || rest === 'workday') return { unit: 'week', interval: 1, weekdays: [1, 2, 3, 4, 5], fromCompletion };
  if (rest === 'weekend') return { unit: 'week', interval: 1, weekdays: [0, 6], fromCompletion };
  const num = /^(\d+)?\s*(day|days|week|weeks|month|months|year|years)$/.exec(rest);
  if (num) {
    const unit = num[2].replace(/s$/, '') as Rule['unit'];
    return { unit, interval: Number(num[1] || 1), fromCompletion };
  }
  const nth = /^(\d{1,2})(st|nd|rd|th)?$/.exec(rest);
  if (nth) return { unit: 'month', interval: 1, monthDay: Number(nth[1]), fromCompletion };
  const days = rest.split(/\s*(?:,|and)\s*/).map((p) => WD[p.trim()]);
  if (days.length && days.every((d) => d !== undefined)) return { unit: 'week', interval: 1, weekdays: [...new Set(days)].sort(), fromCompletion };
  return null;
}

/** First date on/after `from` (inclusive) matching the rule, used when a recurring task is created. */
export function firstOccurrence(rule: Rule, from: string): string {
  if (rule.weekdays) {
    for (let i = 0; i < 7; i++) {
      const d = addDays(from, i);
      if (rule.weekdays.includes(weekday(d))) return d;
    }
  }
  if (rule.monthDay) {
    const d = fromISO(from);
    if (d.getDate() <= rule.monthDay) return addMonths(from, 0, rule.monthDay);
    return addMonths(from, 1, rule.monthDay);
  }
  return from;
}

/** Next due date after completing an occurrence due on `current`. */
export function nextOccurrence(rule: Rule, current: string): string {
  const base = rule.fromCompletion ? today() : current;
  if (rule.weekdays) {
    for (let i = 1; i <= 7 * rule.interval + 7; i++) {
      const d = addDays(base, i);
      if (rule.weekdays.includes(weekday(d))) return d;
    }
  }
  let next: string;
  switch (rule.unit) {
    case 'day': next = addDays(base, rule.interval); break;
    case 'week': next = addDays(base, 7 * rule.interval); break;
    case 'month': next = addMonths(base, rule.interval, rule.monthDay); break;
    case 'year': next = addMonths(base, 12 * rule.interval); break;
  }
  // Never schedule a fixed-schedule task into the past (catch up to today).
  const t = today();
  while (!rule.fromCompletion && next < t && rule.unit === 'day') next = addDays(next, rule.interval);
  return next;
}
