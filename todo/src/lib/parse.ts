// Natural-language parsing for Quick Add and date inputs.
import { addDays, addMonths, startOfWeek, today, toISO, weekday } from './dates';
import { firstOccurrence, parseRule } from './recur';

export interface ParsedDate {
  date: string;
  time: string | null;
  recurrence: string | null;
}
export interface DatePrefs {
  startOfWeek: number;
  nextWeekDay: number;
  weekendDay: number;
}

const WD = '(?:sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat)(?:day|sday|nesday|rsday|urday)?';
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MON = '(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*';

const RECUR_RE = new RegExp(
  `\\b(every!?\\s+(?:other\\s+)?(?:(?:\\d+\\s+)?(?:days?|weeks?|months?|years?)|weekday|workday|weekend|\\d{1,2}(?:st|nd|rd|th)?|${WD}(?:\\s*(?:,|and)\\s*${WD})*)|daily|weekly|monthly|yearly)\\b`,
  'i',
);
const DATE_RE = new RegExp(
  [
    '\\b(?:today|tod|tonight|tomorrow|tmrw?|yesterday)\\b',
    '\\bnext\\s+(?:week|month|year|weekend)\\b',
    '\\bthis\\s+weekend\\b',
    '\\b(?:in\\s+)?\\d+\\s+(?:days?|weeks?|months?)\\b(?!\\s+(?:before|ago))',
    `\\b(?:next\\s+|this\\s+)?${WD}\\b`,
    `\\b${MON}\\s+\\d{1,2}(?:st|nd|rd|th)?(?:,?\\s+\\d{4})?\\b`,
    `\\b\\d{1,2}(?:st|nd|rd|th)?\\s+${MON}(?:\\s+\\d{4})?\\b`,
    '\\b\\d{4}-\\d{2}-\\d{2}\\b',
    '\\b\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?\\b',
  ].join('|'),
  'i',
);
const TIME_RE = /\b(?:at\s+|@\s*)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b|\b(?:at\s+)(\d{1,2})(?::(\d{2}))?\b|\b(\d{1,2}):(\d{2})\b|\b(noon|midnight|morning|evening)\b/i;

function wdIndex(s: string): number {
  const k = s.toLowerCase().slice(0, 3);
  return ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].indexOf(k);
}

function resolveDate(phrase: string, p: DatePrefs): string | null {
  const s = phrase.toLowerCase().trim();
  const t = today();
  if (/^(today|tod|tonight)$/.test(s)) return t;
  if (/^(tomorrow|tmrw?)$/.test(s)) return addDays(t, 1);
  if (s === 'yesterday') return addDays(t, -1);
  if (s === 'next week') {
    const sow = startOfWeek(t, p.startOfWeek);
    const nw = addDays(sow, 7);
    return addDays(nw, (p.nextWeekDay - p.startOfWeek + 7) % 7);
  }
  if (s === 'next month') return addMonths(t.slice(0, 8) + '01', 1);
  if (s === 'next year') return `${Number(t.slice(0, 4)) + 1}-01-01`;
  if (s === 'this weekend' || s === 'next weekend') {
    const base = s === 'next weekend' ? addDays(t, 7) : t;
    const d = (p.weekendDay - weekday(base) + 7) % 7;
    return addDays(base, d);
  }
  let m = /^(?:in\s+)?(\d+)\s+(day|week|month)s?$/.exec(s);
  if (m) {
    const n = Number(m[1]);
    return m[2] === 'day' ? addDays(t, n) : m[2] === 'week' ? addDays(t, 7 * n) : addMonths(t, n);
  }
  m = /^(next\s+|this\s+)?([a-z]+)$/.exec(s);
  if (m && wdIndex(m[2]) >= 0) {
    let d = (wdIndex(m[2]) - weekday(t) + 7) % 7;
    if (d === 0) d = 7;
    return addDays(t, d);
  }
  m = /^([a-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(\d{4}))?$/.exec(s) || null;
  let month = -1, day = 0, year: number | null = null;
  if (m && MONTHS.indexOf(m[1].slice(0, 3)) >= 0) {
    month = MONTHS.indexOf(m[1].slice(0, 3)); day = Number(m[2]); year = m[3] ? Number(m[3]) : null;
  }
  m = /^(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]+)(?:\s+(\d{4}))?$/.exec(s);
  if (m && MONTHS.indexOf(m[2].slice(0, 3)) >= 0) {
    month = MONTHS.indexOf(m[2].slice(0, 3)); day = Number(m[1]); year = m[3] ? Number(m[3]) : null;
  }
  m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (m) return s;
  m = /^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(s);
  if (m) {
    month = Number(m[1]) - 1; day = Number(m[2]);
    year = m[3] ? Number(m[3].length === 2 ? '20' + m[3] : m[3]) : null;
  }
  if (month >= 0 && day >= 1 && day <= 31) {
    const now = new Date();
    let d = new Date(year ?? now.getFullYear(), month, day);
    if (year === null && toISO(d) < t) d = new Date(now.getFullYear() + 1, month, day);
    return toISO(d);
  }
  return null;
}

function resolveTime(m: RegExpExecArray): string | null {
  const word = m[8]?.toLowerCase();
  if (word) return { noon: '12:00', midnight: '00:00', morning: '09:00', evening: '18:00' }[word] ?? null;
  let h: number, min: number;
  if (m[1]) {
    h = Number(m[1]); min = Number(m[2] || 0);
    const ap = m[3].toLowerCase();
    if (h > 12) return null;
    if (ap === 'pm' && h < 12) h += 12;
    if (ap === 'am' && h === 12) h = 0;
  } else if (m[4]) {
    h = Number(m[4]); min = Number(m[5] || 0);
  } else {
    h = Number(m[6]); min = Number(m[7]);
  }
  if (h > 23 || min > 59) return null;
  return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}

// ---------------------------------------------------------------- Turkish dates
// "yarın 17:00", "her pazartesi ve çarşamba", "3 gün sonra", "24 aralık", "akşam 8", "saat 9'da"
const TR_DAYS = ['pazar', 'pazartesi', 'salı', 'çarşamba', 'perşembe', 'cuma', 'cumartesi'];
const TR_WD = '(?:pazartesi|pazar|salı|çarşamba|perşembe|cumartesi|cuma)(?:\\s+günü)?';
const TR_MONTHS = ['ocak', 'şubat', 'mart', 'nisan', 'mayıs', 'haziran', 'temmuz', 'ağustos', 'eylül', 'ekim', 'kasım', 'aralık'];
const TR_UNIT: Record<string, string> = { 'gün': 'day', hafta: 'week', ay: 'month', 'yıl': 'year' };
const tr = (re: string) => new RegExp(`(?<![\\p{L}\\d])(?:${re})(?:['’]?(?:de|da|te|ta|e|a|ye|ya))?(?![\\p{L}\\d:])`, 'iu');
const low = (s: string) => s.toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();
const trDay = (s: string) => TR_DAYS.indexOf(low(s).replace(/ günü$/, ''));
const EN = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const TR_RECUR = tr(`her\\s+hafta\\s*sonu|her\\s+(?:(\\d+)\\s+)?(gün|hafta|ay|yıl)|hafta\\s+içi(?:\\s+her\\s+gün)?|(\\d+)\\s+(günde|haftada|ayda)\\s+bir|her\\s+(${TR_WD}(?:\\s*(?:,|ve)\\s*${TR_WD})*)`);
const TR_DATE = tr(`(bugün|yarın|öbür\\s+gün|bu\\s+(?:akşam|gece)|haftaya|gelecek\\s+hafta|gelecek\\s+ay|(?:bu\\s+)?hafta\\s*sonu)|(\\d+)\\s+(gün|hafta|ay)\\s+sonra|(\\d{1,2})\\s+(${TR_MONTHS.join('|')})(?:\\s+(\\d{4}))?|((?:haftaya\\s+|bu\\s+)?${TR_WD})`);
const TR_TIME = tr('(?:(sabah|öğleden\\s+sonra|akşam|gece)\\s+)?(?:saat\\s+)?(\\d{1,2})[:.](\\d{2})|(sabah|öğleden\\s+sonra|akşam|gece)\\s+(?:saat\\s+)?(\\d{1,2})|saat\\s+(\\d{1,2})');

function turkish(text: string, p: DatePrefs): { rest: string; spans: string[]; date: string | null; time: string | null; recurrence: string | null } {
  const spans: string[] = [];
  let rest = text, date: string | null = null, time: string | null = null, recurrence: string | null = null;
  const cut = (m: RegExpExecArray) => { spans.push(m[0]); rest = rest.replace(m[0], ' '); };
  const t = today();
  let m = TR_RECUR.exec(rest);
  if (m) {
    if (m[2]) recurrence = m[1] ? `every ${m[1]} ${TR_UNIT[low(m[2])]}s` : `every ${TR_UNIT[low(m[2])]}`;
    else if (m[4]) recurrence = `every ${m[3]} ${TR_UNIT[low(m[4]).replace(/d[ea]$/, '')]}s`;
    else if (m[5]) recurrence = `every ${m[5].split(/\s*(?:,|(?<=\s)ve(?=\s))\s*/u).map((x) => EN[trDay(x)]).join(', ')}`;
    else recurrence = /sonu/i.test(m[0]) ? 'every weekend' : 'every weekday';
    cut(m);
  }
  m = TR_DATE.exec(rest);
  if (m) {
    if (m[1]) {
      const w = low(m[1]);
      if (w === 'bugün') date = t;
      else if (w === 'yarın') date = addDays(t, 1);
      else if (w === 'öbür gün') date = addDays(t, 2);
      else if (w.startsWith('bu ') && !w.endsWith('sonu')) { date = t; time = w === 'bu gece' ? '22:00' : '20:00'; }
      else date = resolveDate(w === 'gelecek ay' ? 'next month' : w.endsWith('sonu') ? 'this weekend' : 'next week', p);
    } else if (m[2]) date = m[3] && low(m[3]) === 'ay' ? addMonths(t, Number(m[2])) : addDays(t, Number(m[2]) * (low(m[3]) === 'hafta' ? 7 : 1));
    else if (m[4]) date = resolveDate(`${m[4]} ${MONTHS[TR_MONTHS.indexOf(low(m[5]))]}${m[6] ? ` ${m[6]}` : ''}`, p);
    else if (m[7]) {
      const next = /^haftaya/i.test(m[7]), d = (trDay(m[7].replace(/^(haftaya|bu)\s+/i, '')) - weekday(t) + 7) % 7;
      date = addDays(t, (d || 7) + (next && d ? 7 : 0));
    }
    if (date) cut(m);
  }
  m = TR_TIME.exec(rest);
  if (m && (date || recurrence || !m[2] || /saat/i.test(m[0]))) {
    const part = low(m[1] ?? m[4] ?? ''), min = Number(m[3] ?? 0);
    let h = Number(m[2] ?? m[5] ?? m[6]);
    if (h < 12 && (part === 'akşam' || part === 'öğleden sonra' || (part === 'gece' && h >= 8))) h += 12;
    if (part === 'gece' && h === 12) h = 0;
    if (h < 24 && min < 60) { time = `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`; cut(m); }
  }
  return { rest, spans, date, time, recurrence };
}

interface Extract { parsed: ParsedDate | null; rest: string; spans: string[] }

/** Find and remove date / time / recurrence phrases from free text. */
export function extractDate(text: string, p: DatePrefs): Extract {
  const found = turkish(text, p), spans = found.spans;
  let { rest, recurrence, date, time } = found;

  const r = recurrence ? null : RECUR_RE.exec(rest);
  if (r && parseRule(r[1])) {
    recurrence = r[1].toLowerCase();
    spans.push(r[0]);
    rest = rest.replace(r[0], ' ');
  }
  const d = date ? null : DATE_RE.exec(rest);
  if (d) {
    const res = resolveDate(d[0], p);
    if (res) {
      date = res;
      spans.push(d[0]);
      rest = rest.replace(d[0], ' ');
      if (/^tonight$/i.test(d[0])) time = '20:00';
    }
  }
  const tm = time && !/^tonight$/i.test(d?.[0] ?? '') ? null : TIME_RE.exec(rest);
  if (tm && (date || recurrence || /\b(at|@)\s/i.test(tm[0]) || /am|pm/i.test(tm[0]))) {
    const res = resolveTime(tm);
    if (res) {
      time = res;
      spans.push(tm[0]);
      rest = rest.replace(tm[0], ' ');
    }
  }
  if (recurrence) {
    const rule = parseRule(recurrence)!;
    date = firstOccurrence(rule, date ?? today());
  } else if (time && !date) {
    date = today();
    const now = new Date();
    const [h, mm] = time.split(':').map(Number);
    if (h * 60 + mm < now.getHours() * 60 + now.getMinutes()) date = addDays(date, 1);
  }
  return { parsed: date ? { date, time, recurrence } : null, rest: rest.replace(/\s{2,}/g, ' ').trim(), spans };
}

/** Parse a stand-alone date field ("next friday 3pm", "every mon"). */
export function parseDateInput(text: string, p: DatePrefs): ParsedDate | null {
  if (!text.trim()) return null;
  return extractDate(text, p).parsed;
}

export interface QuickAddResult {
  content: string;
  due: ParsedDate | null;
  priority: number | null;
  labels: string[];
  project: string | null;
  section: string | null;
  deadline: string | null;
  duration: number | null;
  spans: string[];
}

/**
 * Quick Add syntax:
 *   #Project  /Section  @label  p1..p4  {deadline phrase}  for 30min / 1h30m  plus any date phrase.
 * Multi-word project names: #"Home Office" or #Home_Office.
 */
export function parseQuickAdd(text: string, p: DatePrefs, smartDates: boolean): QuickAddResult {
  let s = ` ${text} `;
  const spans: string[] = [];
  const take = (re: RegExp) => {
    const m = re.exec(s);
    if (m) { spans.push(m[0].trim()); s = s.replace(m[0], ' '); }
    return m;
  };
  const labels: string[] = [];
  let m: RegExpExecArray | null;
  const proj = take(/\s#(?:"([^"]+)"|([^\s#@]+))/);
  const project = proj ? (proj[1] ?? proj[2]).replace(/_/g, ' ') : null;
  const sec = take(/\s\/(?:"([^"]+)"|([^\s/]+))/);
  const section = sec ? (sec[1] ?? sec[2]).replace(/_/g, ' ') : null;
  while ((m = take(/\s@(?:"([^"]+)"|([^\s@#]+))/))) labels.push((m[1] ?? m[2]).replace(/_/g, ' '));
  const pr = take(/\s[pP]([1-4])(?=\s)/);
  const priority = pr ? Number(pr[1]) : null;
  let deadline: string | null = null;
  const dl = take(/\{([^}]+)\}/);
  if (dl) deadline = parseDateInput(dl[1], p)?.date ?? null;
  let duration: number | null = null;
  const du = take(/\s(?:for\s+)?(\d+)\s*(h|hr|hrs|hours?)(?:\s*(\d+)\s*(?:m|min|mins|minutes?))?(?=\s)|\s(?:for\s+)?(\d+)\s*(?:m|min|mins|minutes)(?=\s)/i);
  const dt = du ? null : take(/\s(?:(\d+)\s*saat(?:lik)?(?:\s+(\d+)\s*(?:dk|dakika))?|(\d+)\s*(?:dk|dakika)(?:lık)?)(?=\s)(?!\s+sonra)/iu);
  if (dt) duration = dt[1] ? Number(dt[1]) * 60 + Number(dt[2] || 0) : Number(dt[3]);
  if (du) duration = du[1] ? Number(du[1]) * 60 + Number(du[3] || 0) : Number(du[4]);
  let due: ParsedDate | null = null;
  if (smartDates) {
    const ex = extractDate(s, p);
    due = ex.parsed;
    spans.push(...ex.spans.map((x) => x.trim()));
    s = ex.rest;
  }
  return { content: s.replace(/\s{2,}/g, ' ').trim(), due, priority, labels, project, section, deadline, duration, spans };
}
