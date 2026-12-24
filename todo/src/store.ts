// Local-first store: one immutable state object, persisted to IndexedDB, with undo.
import { useSyncExternalStore } from 'react';
import type { Activity, ActivityType, Comment, DataState, Filter, Label, Project, Section, Settings, Task, ViewOptions } from './types';
import { addDays, startOfWeek, today, toISO } from './lib/dates';
import { nextOccurrence, parseRule } from './lib/recur';
import { playSound } from './lib/sounds';
import { stampDiff } from './lib/merge';

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export const COLORS: { name: string; hex: string }[] = [
  { name: 'Grey', hex: '#8a8f98' }, { name: 'Red', hex: '#e5484d' }, { name: 'Orange', hex: '#f76b15' },
  { name: 'Amber', hex: '#ffb224' }, { name: 'Lime', hex: '#99d52a' }, { name: 'Green', hex: '#30a46c' },
  { name: 'Teal', hex: '#12a594' }, { name: 'Cyan', hex: '#05a2c2' }, { name: 'Blue', hex: '#0090ff' },
  { name: 'Indigo', hex: '#4f46e5' }, { name: 'Violet', hex: '#8e4ec6' }, { name: 'Pink', hex: '#e93d82' },
  { name: 'Brown', hex: '#a07553' }, { name: 'Slate', hex: '#475569' },
];

export const DEFAULT_SETTINGS: Settings = {
  theme: 'speakopat', darkMode: 'auto', homeView: 'today', startOfWeek: 1, nextWeekDay: 1, weekendDay: 6,
  smartDates: true, resetSubtasks: true, showCounts: true, swipeRight: 'complete', swipeLeft: 'schedule',
  soundsOn: true, soundVolume: 0.8,
  completeSound: { kind: 'builtin', id: 'marimba' },
  dailyGoalSound: { kind: 'builtin', id: 'fanfare' },
  weeklyGoalSound: { kind: 'builtin', id: 'trophy' },
  pointsOn: true, dailyGoal: 5, weeklyGoal: 25, daysOff: [0, 6], vacation: false, celebrations: true,
  notificationsOn: true, defaultReminderBefore: 0, dailyReviewOn: false, dailyReviewTime: '20:00',
};

export const DEFAULT_VIEW: ViewOptions = { layout: 'list', groupBy: 'none', sortBy: 'manual', sortDir: 'asc', showCompleted: false };

function initialState(): DataState {
  const inbox: Project = { id: 'inbox', name: 'Inbox', color: '#8a8f98', parentId: null, order: 0, favorite: false, archived: false, isInbox: true, comments: [] };
  const t = today();
  const mk = (content: string, extra: Partial<Task> = {}, i = 0): Task => ({
    id: `welcome-${i}`, content, description: '', projectId: 'inbox', sectionId: null, parentId: null, order: i, priority: 4,
    labels: [], due: null, deadline: null, duration: null, reminders: [], comments: [], completed: false, completedAt: null,
    createdAt: Date.now(), ...extra,
  });
  return {
    version: 1,
    device: uid(),
    tasks: [
      mk('Welcome to your Speakopat to-do list 🐾', { due: { date: t, time: null, recurrence: null }, priority: 1, description: 'Tap a task to open its details: sub-tasks, comments, files, reminders and more.' }, 0),
      mk('Try Quick Add: "Gym every mon, wed 7am #Inbox @health p2 for 1h" (Turkish works too: "yarın 17:00 ödev")', { due: { date: t, time: null, recurrence: null } }, 1),
      mk('Pick your completion and daily-goal sounds in Settings → Sounds', { due: { date: addDays(t, 1), time: null, recurrence: null }, priority: 2 }, 2),
    ],
    projects: [inbox],
    sections: [],
    labels: [],
    filters: [
      { id: 'filter-p1', name: 'Priority 1', query: 'p1', color: '#e5484d', favorite: false, order: 0 },
      { id: 'filter-today', name: 'Overdue or today', query: 'today | overdue', color: '#f76b15', favorite: false, order: 1 },
    ],
    activity: [],
    completions: {},
    goalHit: {},
    points: 0,
    pointsLog: [],
    viewOptions: {},
    settings: DEFAULT_SETTINGS,
  };
}

// ---------------------------------------------------------------- persistence
const DB = 'speakopat-todo';
const STORE = 'kv';
function idb(): Promise<IDBDatabase> {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
/** Whose list is open: an account id, or 'guest' when nobody is signed in. Each has its own copy. */
let owner = 'guest';
export const currentOwner = () => owner;
export async function load(who = owner): Promise<DataState | null> {
  try {
    const db = await idb();
    return await new Promise((res) => {
      const r = db.transaction(STORE).objectStore(STORE).get(`state:${who}`);
      r.onsuccess = () => res((r.result as DataState) ?? null);
      r.onerror = () => res(null);
    });
  } catch {
    return null;
  }
}
let saveTimer: number | undefined;
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(async () => {
    saveTimer = undefined;
    await saveNow();
  }, 250);
}
async function saveNow() {
  try {
    const db = await idb();
    db.transaction(STORE, 'readwrite').objectStore(STORE).put(state, `state:${owner}`);
  } catch (e) {
    console.warn('to-do: not saved on this device', e);
  }
}
/** The page may close or switch accounts right after a change. */
export function flush() {
  if (saveTimer === undefined) return;
  clearTimeout(saveTimer);
  saveTimer = undefined;
  void saveNow();
}
export async function forget(who: string) {
  const db = await idb();
  await new Promise<void>((res, rej) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).delete(`state:${who}`);
    tx.oncomplete = () => res();
    tx.onerror = () => rej(tx.error);
  });
}

// ---------------------------------------------------------------- core store
let state: DataState = initialState();
let ready = false;
const listeners = new Set<() => void>();
const undoStack: { label: string; state: DataState }[] = [];

function emit() {
  listeners.forEach((l) => l());
}
function set(next: DataState, undoLabel?: string) {
  if (undoLabel) {
    undoStack.push({ label: undoLabel, state });
    if (undoStack.length > 30) undoStack.shift();
  }
  // Record what changed so sync can merge with other devices.
  state = { ...next, ...stampDiff(state, next) };
  scheduleSave();
  emit();
}
/** Replace local data with a merged copy from the cloud (already stamped; not undoable). */
export function applyRemote(next: DataState) {
  state = next;
  undoStack.length = 0;
  scheduleSave();
  emit();
}
export function getState() {
  return state;
}
export function subscribe(l: () => void): () => void {
  listeners.add(l);
  return () => void listeners.delete(l);
}
export function useStore(): DataState {
  return useSyncExternalStore(subscribe, () => state);
}
export async function initStore(who = 'guest') {
  owner = who;
  const saved = await load();
  if (saved?.version === 1) {
    state = { ...initialState(), ...saved, settings: { ...DEFAULT_SETTINGS, ...saved.settings } };
  }
  ready = true;
  emit();
}
export const isReady = () => ready;

// ---------------------------------------------------------------- UI events (toasts / celebrations)
export type UiEvent =
  | { type: 'toast'; text: string; undo?: boolean }
  | { type: 'celebrate'; kind: 'daily' | 'weekly'; count: number };
const uiListeners = new Set<(e: UiEvent) => void>();
export function onUi(fn: (e: UiEvent) => void) {
  uiListeners.add(fn);
  return () => void uiListeners.delete(fn);
}
function ui(e: UiEvent) {
  uiListeners.forEach((l) => l(e));
}
export function toast(text: string, undo = false) {
  ui({ type: 'toast', text, undo });
}
export function undo() {
  const prev = undoStack.pop();
  if (!prev) return;
  // Undo is a new change for sync purposes: keep today's stamps and diff from the current state.
  const next = { ...prev.state, stamps: state.stamps, tombs: state.tombs, counts: state.counts };
  state = { ...next, ...stampDiff(state, next) };
  scheduleSave();
  emit();
  ui({ type: 'toast', text: `Undone: ${prev.label}` });
}

function log(s: DataState, type: ActivityType, text: string, projectId: string | null, taskId: string | null): Activity[] {
  const a: Activity = { id: uid(), at: Date.now(), type, text, projectId, taskId };
  return [a, ...s.activity].slice(0, 5000);
}

// ---------------------------------------------------------------- tasks
export function newTask(partial: Partial<Task>): Task {
  const s = state;
  const projectId = partial.projectId ?? 'inbox';
  const siblings = s.tasks.filter((t) => t.projectId === projectId && t.parentId === (partial.parentId ?? null));
  const reminders = partial.reminders ?? (partial.due?.time && s.settings.defaultReminderBefore >= 0 ? [{ id: uid(), before: s.settings.defaultReminderBefore }] : []);
  return {
    id: uid(), content: '', description: '', projectId, sectionId: null, parentId: null,
    order: siblings.length ? Math.max(...siblings.map((t) => t.order)) + 1 : 0,
    priority: 4, labels: [], due: null, deadline: null, duration: null, comments: [],
    completed: false, completedAt: null, createdAt: Date.now(), ...partial, reminders,
  };
}
export function addTask(partial: Partial<Task>): Task {
  const t = newTask(partial);
  let labels = state.labels;
  for (const name of t.labels) {
    if (!labels.some((l) => l.name.toLowerCase() === name.toLowerCase()))
      labels = [...labels, { id: uid(), name, color: '#8a8f98', favorite: false, order: labels.length }];
  }
  set({ ...state, tasks: [...state.tasks, t], labels, activity: log(state, 'added', t.content, t.projectId, t.id) }, 'add task');
  return t;
}
export function updateTask(id: string, patch: Partial<Task>, silent = false) {
  const before = state.tasks.find((t) => t.id === id);
  if (!before) return;
  let tasks = state.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t));
  // Moving a parent moves its sub-tasks too.
  if (patch.projectId && patch.projectId !== before.projectId) {
    const ids = descendants(id, tasks);
    tasks = tasks.map((t) => (ids.has(t.id) ? { ...t, projectId: patch.projectId!, sectionId: patch.sectionId ?? null } : t));
  }
  set({ ...state, tasks, activity: silent ? state.activity : log(state, 'updated', before.content, before.projectId, id) }, 'edit task');
}
export function descendants(id: string, tasks = state.tasks): Set<string> {
  const out = new Set<string>();
  const walk = (pid: string) => tasks.filter((t) => t.parentId === pid).forEach((t) => (out.add(t.id), walk(t.id)));
  walk(id);
  return out;
}
export function deleteTask(id: string) {
  const t = state.tasks.find((x) => x.id === id);
  if (!t) return;
  const ids = descendants(id);
  ids.add(id);
  set({ ...state, tasks: state.tasks.filter((x) => !ids.has(x.id)), activity: log(state, 'deleted', t.content, t.projectId, id) }, 'delete task');
  toast('Task deleted', true);
}
export function duplicateTask(id: string) {
  const src = state.tasks.find((x) => x.id === id);
  if (!src) return;
  const map = new Map<string, string>();
  const ids = [id, ...descendants(id)];
  ids.forEach((x) => map.set(x, uid()));
  const copies = state.tasks
    .filter((t) => ids.includes(t.id))
    .map((t) => ({ ...t, id: map.get(t.id)!, parentId: t.parentId && map.has(t.parentId) ? map.get(t.parentId)! : t.parentId, createdAt: Date.now(), order: t.id === id ? t.order + 0.5 : t.order }));
  set({ ...state, tasks: [...state.tasks, ...copies] }, 'duplicate task');
}

function countWeek(completions: Record<string, number>, s: Settings): number {
  const sow = startOfWeek(today(), s.startOfWeek);
  let n = 0;
  for (let i = 0; i < 7; i++) n += completions[addDays(sow, i)] ?? 0;
  return n;
}

export function completeTask(id: string) {
  const s = state;
  const task = s.tasks.find((t) => t.id === id);
  if (!task || task.completed) return;
  const now = Date.now();
  const d = today();
  let tasks = s.tasks;
  const rule = task.due?.recurrence ? parseRule(task.due.recurrence) : null;
  if (rule && task.due) {
    const next = nextOccurrence(rule, task.due.date);
    const subs = descendants(id);
    tasks = tasks.map((t) => {
      if (t.id === id) return { ...t, due: { ...task.due!, date: next }, reminders: t.reminders.filter((r) => r.at === undefined) };
      if (s.settings.resetSubtasks && subs.has(t.id)) return { ...t, completed: false, completedAt: null };
      return t;
    });
  } else {
    const subs = descendants(id);
    tasks = tasks.map((t) => (t.id === id || (subs.has(t.id) && !t.completed) ? { ...t, completed: true, completedAt: now } : t));
  }
  const completions = { ...s.completions, [d]: (s.completions[d] ?? 0) + 1 };
  let points = s.points;
  const pointsLog = [...s.pointsLog];
  const goalHit = { ...s.goalHit };
  const st = s.settings;
  if (st.pointsOn) {
    const pts = 5 - task.priority + 1; // p1 = 4 pts … p4 = 1 pt
    points += pts;
    pointsLog.unshift({ date: d, delta: pts, reason: 'Completed a task' });
  }
  let event: UiEvent | null = null;
  if (st.dailyGoal > 0 && completions[d] >= st.dailyGoal && !goalHit[d]) {
    goalHit[d] = true;
    if (st.pointsOn) { points += 10; pointsLog.unshift({ date: d, delta: 10, reason: 'Daily goal reached' }); }
    event = { type: 'celebrate', kind: 'daily', count: completions[d] };
  }
  const wk = 'w' + startOfWeek(d, st.startOfWeek);
  const weekCount = countWeek(completions, st);
  if (st.weeklyGoal > 0 && weekCount >= st.weeklyGoal && !goalHit[wk]) {
    goalHit[wk] = true;
    if (st.pointsOn) { points += 30; pointsLog.unshift({ date: d, delta: 30, reason: 'Weekly goal reached' }); }
    event = { type: 'celebrate', kind: 'weekly', count: weekCount };
  }
  set({ ...s, tasks, completions, points, pointsLog: pointsLog.slice(0, 1000), goalHit, activity: log(s, 'completed', task.content, task.projectId, id) }, 'complete task');

  // Sounds: the goal sound replaces the completion sound when a goal is reached.
  if (st.soundsOn) {
    if (event?.type === 'celebrate') playSound(event.kind === 'daily' ? st.dailyGoalSound : st.weeklyGoalSound, st.soundVolume);
    else playSound(st.completeSound, st.soundVolume);
  }
  if (event) ui(event);
  toast(rule ? `Completed — next: ${tasks.find((t) => t.id === id)?.due?.date}` : '1 task completed', true);
}
export function uncompleteTask(id: string) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;
  const ids = new Set([id]);
  // Re-opening a sub-task re-opens its parents.
  let p = task.parentId;
  while (p) { ids.add(p); p = state.tasks.find((t) => t.id === p)?.parentId ?? null; }
  // Take the completion (and its points) back off the day it was counted on, so goals can be reached (and sound) again.
  const completions = { ...state.completions };
  const goalHit = { ...state.goalHit };
  let points = state.points;
  let pointsLog = state.pointsLog;
  if (task.completed && task.completedAt) {
    if (state.settings.pointsOn) {
      const pts = Math.min(points, 5 - task.priority + 1);
      points -= pts;
      pointsLog = [{ date: today(), delta: -pts, reason: 'Reopened a task' }, ...pointsLog].slice(0, 1000);
    }
    const day = toISO(new Date(task.completedAt));
    completions[day] = Math.max(0, (completions[day] ?? 0) - 1);
    if (completions[day] < state.settings.dailyGoal) delete goalHit[day];
    const wk = 'w' + startOfWeek(day, state.settings.startOfWeek);
    if (countWeek(completions, state.settings) < state.settings.weeklyGoal) delete goalHit[wk];
  }
  set({ ...state, completions, goalHit, points, pointsLog, tasks: state.tasks.map((t) => (ids.has(t.id) ? { ...t, completed: false, completedAt: null } : t)), activity: log(state, 'uncompleted', task.content, task.projectId, id) }, 'reopen task');
}
export function toggleTask(id: string) {
  const t = state.tasks.find((x) => x.id === id);
  if (t?.completed) uncompleteTask(id);
  else completeTask(id);
}
/** Put `id` before `beforeId` (or at the end) inside the given project/section/parent. */
export function moveTaskTo(id: string, target: { projectId: string; sectionId: string | null; parentId?: string | null; beforeId?: string | null; due?: Task['due'] }) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task || id === target.beforeId) return;
  const parentId = target.parentId ?? null;
  if (parentId && (parentId === id || descendants(id).has(parentId))) return;
  const siblings = state.tasks
    .filter((t) => t.id !== id && t.projectId === target.projectId && t.sectionId === target.sectionId && t.parentId === parentId)
    .sort((a, b) => a.order - b.order);
  const idx = target.beforeId ? siblings.findIndex((t) => t.id === target.beforeId) : -1;
  const ordered = [...siblings];
  ordered.splice(idx < 0 ? ordered.length : idx, 0, task);
  const orders = new Map(ordered.map((t, i) => [t.id, i]));
  const subs = descendants(id);
  set({
    ...state,
    tasks: state.tasks.map((t) => {
      if (t.id === id) return { ...t, projectId: target.projectId, sectionId: target.sectionId, parentId, order: orders.get(t.id)!, ...(target.due !== undefined ? { due: target.due } : {}) };
      if (subs.has(t.id)) return { ...t, projectId: target.projectId, sectionId: target.sectionId };
      return orders.has(t.id) ? { ...t, order: orders.get(t.id)! } : t;
    }),
  }, 'move task');
}
export function addComment(taskId: string | null, projectId: string | null, c: Omit<Comment, 'id' | 'createdAt'>) {
  const comment: Comment = { ...c, id: uid(), createdAt: Date.now() };
  if (taskId) {
    const t = state.tasks.find((x) => x.id === taskId);
    set({ ...state, tasks: state.tasks.map((x) => (x.id === taskId ? { ...x, comments: [...x.comments, comment] } : x)), activity: log(state, 'commented', t?.content ?? '', t?.projectId ?? null, taskId) });
  } else if (projectId) {
    set({ ...state, projects: state.projects.map((p) => (p.id === projectId ? { ...p, comments: [...p.comments, comment] } : p)) });
  }
}
export function deleteComment(taskId: string | null, projectId: string | null, commentId: string) {
  if (taskId) set({ ...state, tasks: state.tasks.map((x) => (x.id === taskId ? { ...x, comments: x.comments.filter((c) => c.id !== commentId) } : x)) }, 'delete comment');
  else if (projectId) set({ ...state, projects: state.projects.map((p) => (p.id === projectId ? { ...p, comments: p.comments.filter((c) => c.id !== commentId) } : p)) }, 'delete comment');
}

// ---------------------------------------------------------------- projects / sections / labels / filters
export function addProject(p: Partial<Project>): Project {
  const proj: Project = { id: uid(), name: 'New project', color: '#4f46e5', parentId: null, order: state.projects.length, favorite: false, archived: false, comments: [], ...p };
  set({ ...state, projects: [...state.projects, proj], activity: log(state, 'project_added', proj.name, proj.id, null) }, 'add project');
  return proj;
}
export function updateProject(id: string, patch: Partial<Project>) {
  set({ ...state, projects: state.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)), activity: patch.archived ? log(state, 'project_archived', state.projects.find((p) => p.id === id)?.name ?? '', id, null) : state.activity }, 'edit project');
}
export function projectDescendants(id: string): Set<string> {
  const out = new Set<string>();
  const walk = (pid: string) => state.projects.filter((p) => p.parentId === pid).forEach((p) => (out.add(p.id), walk(p.id)));
  walk(id);
  return out;
}
export function deleteProject(id: string) {
  const ids = projectDescendants(id);
  ids.add(id);
  const name = state.projects.find((p) => p.id === id)?.name ?? '';
  set({
    ...state,
    projects: state.projects.filter((p) => !ids.has(p.id)),
    sections: state.sections.filter((s) => !ids.has(s.projectId)),
    tasks: state.tasks.filter((t) => !ids.has(t.projectId)),
    activity: log(state, 'project_deleted', name, null, null),
  }, 'delete project');
  toast('Project deleted', true);
}
export function addSection(projectId: string, name: string, beforeOrder?: number): Section {
  const order = beforeOrder ?? state.sections.filter((s) => s.projectId === projectId).length;
  const sec: Section = { id: uid(), projectId, name, order };
  set({ ...state, sections: [...state.sections, sec] }, 'add section');
  return sec;
}
export function updateSection(id: string, patch: Partial<Section>) {
  set({ ...state, sections: state.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)) }, 'edit section');
}
export function deleteSection(id: string) {
  set({ ...state, sections: state.sections.filter((s) => s.id !== id), tasks: state.tasks.filter((t) => t.sectionId !== id) }, 'delete section');
}
export function addLabel(p: Partial<Label>): Label {
  const l: Label = { id: uid(), name: 'label', color: '#8a8f98', favorite: false, order: state.labels.length, ...p };
  set({ ...state, labels: [...state.labels, l] }, 'add label');
  return l;
}
export function updateLabel(id: string, patch: Partial<Label>) {
  const old = state.labels.find((l) => l.id === id);
  let tasks = state.tasks;
  if (old && patch.name && patch.name !== old.name) tasks = tasks.map((t) => ({ ...t, labels: t.labels.map((n) => (n === old.name ? patch.name! : n)) }));
  set({ ...state, tasks, labels: state.labels.map((l) => (l.id === id ? { ...l, ...patch } : l)) }, 'edit label');
}
export function deleteLabel(id: string) {
  const old = state.labels.find((l) => l.id === id);
  set({ ...state, labels: state.labels.filter((l) => l.id !== id), tasks: state.tasks.map((t) => ({ ...t, labels: t.labels.filter((n) => n !== old?.name) })) }, 'delete label');
}
export function addFilter(p: Partial<Filter>): Filter {
  const f: Filter = { id: uid(), name: 'Filter', query: 'today', color: '#4f46e5', favorite: false, order: state.filters.length, ...p };
  set({ ...state, filters: [...state.filters, f] }, 'add filter');
  return f;
}
export function updateFilter(id: string, patch: Partial<Filter>) {
  set({ ...state, filters: state.filters.map((f) => (f.id === id ? { ...f, ...patch } : f)) }, 'edit filter');
}
export function deleteFilter(id: string) {
  set({ ...state, filters: state.filters.filter((f) => f.id !== id) }, 'delete filter');
}

// ---------------------------------------------------------------- settings / views / data
export function updateSettings(patch: Partial<Settings>) {
  const goalHit = { ...state.goalHit };
  // A changed goal can be reached (and celebrated) again today / this week.
  if (patch.dailyGoal !== undefined && patch.dailyGoal !== state.settings.dailyGoal) delete goalHit[today()];
  if (patch.weeklyGoal !== undefined && patch.weeklyGoal !== state.settings.weeklyGoal) delete goalHit['w' + startOfWeek(today(), state.settings.startOfWeek)];
  set({ ...state, goalHit, settings: { ...state.settings, ...patch } });
}
export function viewOptionsFor(key: string): ViewOptions {
  return { ...DEFAULT_VIEW, ...(state.viewOptions[key] ?? {}) };
}
export function setViewOptions(key: string, patch: Partial<ViewOptions>) {
  set({ ...state, viewOptions: { ...state.viewOptions, [key]: { ...viewOptionsFor(key), ...patch } } });
}
export function exportAll(): string {
  return JSON.stringify(state, null, 1);
}
export function importAll(json: string) {
  const data = readBackup(json);
  if (!data) throw new Error('This is not a to-do backup file');
  set({ ...initialState(), ...data, device: state.device, stamps: state.stamps, tombs: state.tombs, counts: state.counts, settings: { ...DEFAULT_SETTINGS, ...data.settings } }, 'import backup');
}
/** Backups made by Donely (the desktop version of this list) use older names for points and sounds. */
export function readBackup(json: string): DataState | null {
  let d: Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  try { d = JSON.parse(json); } catch { return null; }
  if (d?.version !== 1 || !Array.isArray(d.tasks) || !Array.isArray(d.projects)) return null;
  const { karma, karmaLog, ...rest } = d;
  const { karmaOn, ...settings } = d.settings ?? {};
  for (const [k, id] of [['completeSound', 'marimba'], ['dailyGoalSound', 'fanfare']] as const)
    if (settings[k]?.kind === 'builtin' && /^(my-|todoist)/.test(settings[k].id)) settings[k] = { kind: 'builtin', id };
  return { ...rest, points: d.points ?? karma ?? 0, pointsLog: d.pointsLog ?? karmaLog ?? [], settings: { pointsOn: karmaOn ?? true, ...settings } } as DataState;
}
/** Insert a project template (exported project JSON) as a new project. */
export function importTemplate(json: string) {
  const tpl = JSON.parse(json) as { project: Project; sections: Section[]; tasks: Task[] };
  if (!tpl.project || !Array.isArray(tpl.tasks)) throw new Error('This is not a project template');
  const map = new Map<string, string>();
  const newId = (old: string) => (map.has(old) ? map.get(old)! : (map.set(old, uid()), map.get(old)!));
  const project: Project = { ...tpl.project, id: newId(tpl.project.id), isInbox: false, parentId: null, order: state.projects.length, comments: [] };
  const sections = tpl.sections.map((s) => ({ ...s, id: newId(s.id), projectId: project.id }));
  const tasks = tpl.tasks.map((t) => ({ ...t, id: newId(t.id), projectId: project.id, sectionId: t.sectionId ? newId(t.sectionId) : null, parentId: t.parentId ? newId(t.parentId) : null, completed: false, completedAt: null, createdAt: Date.now() }));
  set({ ...state, projects: [...state.projects, project], sections: [...state.sections, ...sections], tasks: [...state.tasks, ...tasks] }, 'import template');
  return project;
}
export function exportTemplate(projectId: string): string {
  const project = state.projects.find((p) => p.id === projectId);
  return JSON.stringify({ project, sections: state.sections.filter((s) => s.projectId === projectId), tasks: state.tasks.filter((t) => t.projectId === projectId && !t.completed) }, null, 1);
}
export function exportCsv(projectId: string): string {
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const secs = new Map(state.sections.map((s) => [s.id, s.name]));
  const rows = [['Task', 'Description', 'Section', 'Priority', 'Due date', 'Due time', 'Recurrence', 'Deadline', 'Duration (min)', 'Labels', 'Completed']];
  for (const t of state.tasks.filter((x) => x.projectId === projectId))
    rows.push([t.content, t.description, t.sectionId ? secs.get(t.sectionId) ?? '' : '', `P${t.priority}`, t.due?.date ?? '', t.due?.time ?? '', t.due?.recurrence ?? '', t.deadline ?? '', String(t.duration ?? ''), t.labels.join(' '), t.completed ? 'yes' : '']);
  return rows.map((r) => r.map(esc).join(',')).join('\r\n');
}
