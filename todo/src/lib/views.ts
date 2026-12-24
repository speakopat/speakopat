// Sorting, grouping and productivity stats.
import type { DataState, Task, ViewOptions } from '../types';
import { addDays, formatLongDate, today, weekday } from './dates';

export function sortTasks(tasks: Task[], v: ViewOptions, s: DataState): Task[] {
  const projOrder = new Map(s.projects.map((p) => [p.id, p.order]));
  const dueKey = (t: Task) => (t.due ? t.due.date + (t.due.time ?? '99:99') : '9999');
  const cmp: Record<ViewOptions['sortBy'], (a: Task, b: Task) => number> = {
    manual: (a, b) => a.order - b.order,
    date: (a, b) => dueKey(a).localeCompare(dueKey(b)) || a.priority - b.priority,
    priority: (a, b) => a.priority - b.priority || dueKey(a).localeCompare(dueKey(b)),
    name: (a, b) => a.content.localeCompare(b.content),
    added: (a, b) => a.createdAt - b.createdAt,
    deadline: (a, b) => (a.deadline ?? '9999').localeCompare(b.deadline ?? '9999'),
    project: (a, b) => (projOrder.get(a.projectId) ?? 0) - (projOrder.get(b.projectId) ?? 0) || a.order - b.order,
  };
  const out = [...tasks].sort(cmp[v.sortBy]);
  return v.sortDir === 'desc' && v.sortBy !== 'manual' ? out.reverse() : out;
}

export interface Group { key: string; title: string; tasks: Task[] }

export function groupTasks(tasks: Task[], v: ViewOptions, s: DataState): Group[] {
  if (v.groupBy === 'none') return [{ key: 'all', title: '', tasks }];
  const map = new Map<string, Group>();
  const add = (key: string, title: string, t: Task) => {
    if (!map.has(key)) map.set(key, { key, title, tasks: [] });
    map.get(key)!.tasks.push(t);
  };
  const t0 = today();
  for (const t of tasks) {
    switch (v.groupBy) {
      case 'date':
        if (!t.due) add('~nodate', 'No date', t);
        else if (t.due.date < t0) add('0overdue', 'Overdue', t);
        else add(t.due.date, formatLongDate(t.due.date), t);
        break;
      case 'deadline':
        add(t.deadline ?? '~none', t.deadline ? formatLongDate(t.deadline) : 'No deadline', t);
        break;
      case 'priority':
        add(String(t.priority), t.priority === 4 ? 'Priority 4' : `Priority ${t.priority}`, t);
        break;
      case 'label':
        if (!t.labels.length) add('~none', 'No label', t);
        t.labels.forEach((l) => add(l.toLowerCase(), l, t));
        break;
      case 'project': {
        const p = s.projects.find((x) => x.id === t.projectId);
        add(String(p?.order ?? 0).padStart(5, '0') + t.projectId, p?.name ?? 'Unknown', t);
        break;
      }
    }
  }
  return [...map.values()].sort((a, b) => a.key.localeCompare(b.key));
}

// ---------------------------------------------------------------- paw points & streaks
export const LEVELS = [
  { name: 'Kitten', min: 0 }, { name: 'Explorer', min: 500 }, { name: 'Hunter', min: 2500 },
  { name: 'Captain', min: 5000 }, { name: 'Lynx', min: 7500 }, { name: 'Tiger', min: 10000 },
  { name: 'Lionheart', min: 20000 }, { name: 'Golden Paw', min: 50000 },
];
export function levelFor(points: number) {
  let i = 0;
  while (i + 1 < LEVELS.length && points >= LEVELS[i + 1].min) i++;
  const next = LEVELS[i + 1];
  return { level: LEVELS[i], index: i, next, progress: next ? (points - LEVELS[i].min) / (next.min - LEVELS[i].min) : 1 };
}

/** Consecutive days meeting the daily goal; days off and vacation don't break the streak. */
export function streaks(s: DataState): { current: number; longest: number } {
  const st = s.settings;
  if (st.dailyGoal <= 0) return { current: 0, longest: 0 };
  const dates = Object.keys(s.completions).sort();
  if (!dates.length) return { current: 0, longest: 0 };
  let longest = 0, run = 0;
  const t0 = today();
  let current = 0;
  for (let d = dates[0]; d <= t0; d = addDays(d, 1)) {
    const hit = (s.completions[d] ?? 0) >= st.dailyGoal;
    const off = st.daysOff.includes(weekday(d));
    if (hit) run++;
    else if (!off && d !== t0 && !(st.vacation)) run = 0;
    longest = Math.max(longest, run);
  }
  current = run;
  return { current, longest };
}
