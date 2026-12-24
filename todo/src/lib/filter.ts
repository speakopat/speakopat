// Filter query language.
//   a & b   a | b   !a   (a | b)   comma separates independent lists
// Terms: today, tomorrow, overdue/od, no date, no time, no deadline, no labels, recurring,
//   subtask, p1..p4, #Project, ##Project (with sub-projects), /Section, @label, N days / next N days,
//   due before: <date>, due after: <date>, deadline before: <date>, date: <date>,
//   search: text, all, completed, any date phrase ("monday", "dec 24").
import type { DataState, Task } from '../types';
import { addDays, today } from './dates';
import { parseDateInput, type DatePrefs } from './parse';

type Pred = (t: Task) => boolean;

export function compileFilter(query: string, s: DataState): { name: string; pred: Pred }[] {
  return splitTop(query, ',').map((part) => ({ name: part.trim(), pred: compileExpr(part, s) }));
}

function splitTop(q: string, sep: string): string[] {
  const out: string[] = [];
  let depth = 0, cur = '';
  for (const ch of q) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === sep && depth === 0) { out.push(cur); cur = ''; } else cur += ch;
  }
  out.push(cur);
  return out.filter((x) => x.trim());
}

function compileExpr(q: string, s: DataState): Pred {
  const tokens = tokenize(q);
  let i = 0;
  const peek = () => tokens[i];
  const parseOr = (): Pred => {
    let left = parseAnd();
    while (peek() === '|') { i++; const r = parseAnd(); const l = left; left = (t) => l(t) || r(t); }
    return left;
  };
  const parseAnd = (): Pred => {
    let left = parseNot();
    while (peek() === '&') { i++; const r = parseNot(); const l = left; left = (t) => l(t) && r(t); }
    return left;
  };
  const parseNot = (): Pred => {
    if (peek() === '!') { i++; const p = parseNot(); return (t) => !p(t); }
    if (peek() === '(') { i++; const p = parseOr(); if (peek() === ')') i++; return p; }
    const tok = tokens[i++];
    return tok === undefined ? () => true : term(tok, s);
  };
  try {
    return parseOr();
  } catch {
    return () => false;
  }
}

function tokenize(q: string): string[] {
  const out: string[] = [];
  let cur = '';
  const flush = () => { if (cur.trim()) out.push(cur.trim()); cur = ''; };
  for (let k = 0; k < q.length; k++) {
    const ch = q[k];
    // "!" directly followed by a term (no space) is negation; inside a term ("every!") keep it.
    if ('&|()'.includes(ch) || (ch === '!' && !cur.trim())) { flush(); out.push(ch); } else cur += ch;
  }
  flush();
  return out;
}

function term(raw: string, s: DataState): Pred {
  const tok = raw.trim();
  const low = tok.toLowerCase();
  const t0 = today();
  const prefs: DatePrefs = s.settings;
  const projectIds = (name: string, deep: boolean) => {
    const ids = new Set(s.projects.filter((p) => p.name.toLowerCase() === name.toLowerCase()).map((p) => p.id));
    if (deep) {
      let added = true;
      while (added) {
        added = false;
        for (const p of s.projects) if (p.parentId && ids.has(p.parentId) && !ids.has(p.id)) { ids.add(p.id); added = true; }
      }
    }
    return ids;
  };
  if (low === 'all' || low === 'view all') return () => true;
  if (low === 'today') return (t) => t.due?.date === t0;
  if (low === 'tomorrow') return (t) => t.due?.date === addDays(t0, 1);
  if (low === 'overdue' || low === 'od') return (t) => !!t.due && (t.due.date < t0 || (t.due.date === t0 && !!t.due.time && t.due.time < nowHM()));
  if (low === 'no date') return (t) => !t.due;
  if (low === 'no time') return (t) => !!t.due && !t.due.time;
  if (low === 'no deadline') return (t) => !t.deadline;
  if (low === 'no labels') return (t) => t.labels.length === 0;
  if (low === 'no priority') return (t) => t.priority === 4;
  if (low === 'recurring') return (t) => !!t.due?.recurrence;
  if (low === 'subtask') return (t) => !!t.parentId;
  if (low === 'completed') return (t) => t.completed;
  let m = /^p([1-4])$/.exec(low);
  if (m) return (t) => t.priority === Number(m![1]);
  m = /^(?:next\s+)?(\d+)\s+days?$/.exec(low);
  if (m) { const end = addDays(t0, Number(m[1])); return (t) => !!t.due && t.due.date >= t0 && t.due.date <= end; }
  if (tok.startsWith('##')) { const ids = projectIds(tok.slice(2), true); return (t) => ids.has(t.projectId); }
  if (tok.startsWith('#')) { const ids = projectIds(tok.slice(1), false); return (t) => ids.has(t.projectId); }
  if (tok.startsWith('/')) {
    const name = tok.slice(1).toLowerCase();
    const ids = new Set(s.sections.filter((x) => x.name.toLowerCase() === name).map((x) => x.id));
    return (t) => !!t.sectionId && ids.has(t.sectionId);
  }
  if (tok.startsWith('@')) {
    const name = tok.slice(1).toLowerCase();
    if (name.endsWith('*')) { const pre = name.slice(0, -1); return (t) => t.labels.some((l) => l.toLowerCase().startsWith(pre)); }
    return (t) => t.labels.some((l) => l.toLowerCase() === name);
  }
  m = /^search:\s*(.+)$/i.exec(tok);
  if (m) { const q = m[1].toLowerCase(); return (t) => t.content.toLowerCase().includes(q) || t.description.toLowerCase().includes(q); }
  m = /^(due|deadline)\s+(before|after):\s*(.+)$/i.exec(tok);
  if (m) {
    const d = parseDateInput(m[3], prefs)?.date;
    if (!d) return () => false;
    const field = m[1].toLowerCase();
    const get = (t: Task) => (field === 'due' ? t.due?.date : t.deadline ?? undefined);
    return m[2].toLowerCase() === 'before' ? (t) => !!get(t) && get(t)! < d : (t) => !!get(t) && get(t)! > d;
  }
  m = /^(?:date|due|deadline):\s*(.+)$/i.exec(tok);
  if (m) {
    const d = parseDateInput(m[1], prefs)?.date;
    const isDl = /^deadline/i.test(tok);
    return (t) => !!d && (isDl ? t.deadline === d : t.due?.date === d);
  }
  const d = parseDateInput(tok, prefs);
  if (d) return (t) => t.due?.date === d.date;
  // Fallback: plain text search
  return (t) => t.content.toLowerCase().includes(low);
}

function nowHM() {
  const n = new Date();
  return `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
}
