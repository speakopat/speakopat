// Reminders are shown by the site itself (www/todo-link.js), so they arrive on every page of
// Speakopat, and only for the account that is signed in. The list just hands over its plan.
import type { DataState, Reminder, Task } from '../types';
import { currentOwner } from '../store';
import { dueDateTime } from './dates';
import { link } from './link';

export function reminderTime(t: Task, r: Reminder): number | null {
  if (r.at) return r.at;
  if (r.before !== undefined && t.due) return dueDateTime(t.due.date, t.due.time).getTime() - r.before * 60000;
  return null;
}
export const requestPermission = () => link.ask();

export function sharePlan(get: () => DataState, subscribe: (fn: () => void) => () => void) {
  let timer: number | undefined;
  const run = () => { timer = undefined; link.plan(currentOwner(), get()); };
  run();
  const un = subscribe(() => { timer ??= window.setTimeout(run, 400); });
  const leave = () => { if (timer !== undefined) { clearTimeout(timer); run(); } };
  window.addEventListener('pagehide', leave);
  return () => { un(); leave(); window.removeEventListener('pagehide', leave); };
}
