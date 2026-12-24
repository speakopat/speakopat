import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Due, Task } from '../types';
import { addDays, addMonths, DAY_NAMES, formatDue, fromISO, MONTH_NAMES, startOfWeek, today, toISO, weekday } from '../lib/dates';
import { parseDateInput } from '../lib/parse';
import { addLabel, useStore } from '../store';
import { Icon } from './icons';

// ---------------------------------------------------------------- popover
export function Popover({ anchor, onClose, children, width = 280 }: { anchor: HTMLElement | null; onClose: () => void; children: ReactNode; width?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  useLayoutEffect(() => {
    if (!anchor) return;
    const r = anchor.getBoundingClientRect();
    const h = ref.current?.offsetHeight ?? 300;
    let top = r.bottom + 4;
    if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 4);
    const left = Math.min(Math.max(8, r.left), window.innerWidth - width - 8);
    setPos({ top, left });
  }, [anchor, width]);
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node) && !anchor?.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (e.stopPropagation(), onClose());
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey, true); };
  }, [anchor, onClose]);
  return createPortal(
    <div ref={ref} className="popover" style={{ top: pos.top, left: pos.left, width }}>{children}</div>,
    document.body,
  );
}

/** Button that toggles a popover. */
export function PopButton({ label, className, title, children, width }: { label: ReactNode; className?: string; title?: string; width?: number; children: (close: () => void) => ReactNode }) {
  const [el, setEl] = useState<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" ref={setEl} className={className ?? 'chip'} title={title} onClick={() => setOpen((o) => !o)}>{label}</button>
      {open && <Popover anchor={el} width={width} onClose={() => setOpen(false)}>{children(() => setOpen(false))}</Popover>}
    </>
  );
}

// ---------------------------------------------------------------- date picker
export function DatePicker({ value, onChange, allowRecurring = true }: { value: Due | null; onChange: (d: Due | null) => void; allowRecurring?: boolean }) {
  const s = useStore();
  const [text, setText] = useState('');
  const [month, setMonth] = useState(() => (value?.date ?? today()).slice(0, 8) + '01');
  const parsed = useMemo(() => parseDateInput(text, s.settings), [text, s.settings]);
  const t0 = today();
  const quick: { label: string; icon: string; date: string | null }[] = [
    { label: 'Today', icon: 'today', date: t0 },
    { label: 'Tomorrow', icon: 'sun', date: addDays(t0, 1) },
    { label: 'This weekend', icon: 'calendar', date: addDays(t0, (s.settings.weekendDay - weekday(t0) + 7) % 7 || 7) },
    { label: 'Next week', icon: 'upcoming', date: addDays(startOfWeek(t0, s.settings.startOfWeek), 7 + ((s.settings.nextWeekDay - s.settings.startOfWeek + 7) % 7)) },
    { label: 'No date', icon: 'close', date: null },
  ];
  const first = startOfWeek(month, s.settings.startOfWeek);
  const days = Array.from({ length: 42 }, (_, i) => addDays(first, i));
  const pick = (date: string) => onChange({ date, time: value?.time ?? null, recurrence: value?.recurrence ?? null });
  return (
    <div className="datepicker">
      <input
        autoFocus
        className="input"
        placeholder={allowRecurring ? 'Type a date: "next fri 3pm", "every mon"' : 'Type a date'}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && parsed) onChange(allowRecurring ? parsed : { ...parsed, recurrence: null });
        }}
      />
      {text && <div className="dp-preview">{parsed ? <>{formatDue(parsed.date, parsed.time)}{parsed.recurrence && allowRecurring ? ` · ${parsed.recurrence}` : ''} — press Enter</> : 'No date recognized'}</div>}
      <div className="dp-quick">
        {quick.map((q) => (
          <button key={q.label} type="button" className="menu-item" onClick={() => (q.date ? pick(q.date) : onChange(null))}>
            <Icon name={q.icon} /> <span>{q.label}</span>
            {q.date && <small>{DAY_NAMES[weekday(q.date)].slice(0, 3)}</small>}
          </button>
        ))}
      </div>
      <div className="dp-head">
        <b>{MONTH_NAMES[fromISO(month).getMonth()]} {fromISO(month).getFullYear()}</b>
        <span>
          <button type="button" className="icon-btn" onClick={() => setMonth(addMonths(month, -1))}><Icon name="left" size={16} /></button>
          <button type="button" className="icon-btn" onClick={() => setMonth(t0.slice(0, 8) + '01')}>•</button>
          <button type="button" className="icon-btn" onClick={() => setMonth(addMonths(month, 1))}><Icon name="chevron" size={16} /></button>
        </span>
      </div>
      <div className="dp-grid">
        {Array.from({ length: 7 }, (_, i) => <span key={i} className="dp-dow">{DAY_NAMES[(s.settings.startOfWeek + i) % 7][0]}</span>)}
        {days.map((d) => (
          <button
            key={d}
            type="button"
            className={`dp-day${d.slice(0, 7) !== month.slice(0, 7) ? ' other' : ''}${d === t0 ? ' today' : ''}${d === value?.date ? ' sel' : ''}${d < t0 ? ' past' : ''}`}
            onClick={() => pick(d)}
          >
            {fromISO(d).getDate()}
          </button>
        ))}
      </div>
      <div className="dp-foot">
        <label>
          <Icon name="clock" size={16} />
          <input type="time" value={value?.time ?? ''} onChange={(e) => onChange({ date: value?.date ?? t0, time: e.target.value || null, recurrence: value?.recurrence ?? null })} />
        </label>
        {allowRecurring && (
          <label>
            <Icon name="repeat" size={16} />
            <select value={value?.recurrence ?? ''} onChange={(e) => onChange({ date: value?.date ?? t0, time: value?.time ?? null, recurrence: e.target.value || null })}>
              <option value="">No repeat</option>
              <option value="every day">Every day</option>
              <option value="every weekday">Every weekday</option>
              <option value={`every ${DAY_NAMES[weekday(value?.date ?? t0)].toLowerCase()}`}>Every week ({DAY_NAMES[weekday(value?.date ?? t0)]})</option>
              <option value="every 2 weeks">Every 2 weeks</option>
              <option value={`every ${fromISO(value?.date ?? t0).getDate()}`}>Every month (day {fromISO(value?.date ?? t0).getDate()})</option>
              <option value="every year">Every year</option>
              {value?.recurrence && !['every day', 'every weekday', 'every 2 weeks', 'every year'].includes(value.recurrence) && <option value={value.recurrence}>{value.recurrence}</option>}
            </select>
          </label>
        )}
      </div>
    </div>
  );
}

export function dueClass(due: Due | null, completed = false): string {
  if (!due || completed) return '';
  const t0 = today();
  if (due.date < t0) return 'overdue';
  if (due.date === t0) return 'is-today';
  if (due.date === addDays(t0, 1)) return 'is-tomorrow';
  if (due.date <= addDays(t0, 6)) return 'is-week';
  return '';
}

// ---------------------------------------------------------------- priority
export const PRIORITY_COLORS: Record<number, string> = { 1: 'var(--p1)', 2: 'var(--p2)', 3: 'var(--p3)', 4: 'var(--p4)' };
export function PriorityMenu({ value, onChange }: { value: number; onChange: (p: Task['priority']) => void }) {
  return (
    <div className="menu">
      {([1, 2, 3, 4] as const).map((p) => (
        <button key={p} type="button" className={`menu-item${value === p ? ' active' : ''}`} onClick={() => onChange(p)}>
          <span style={{ color: PRIORITY_COLORS[p] }}><Icon name="flag" fill={p < 4} /></span> Priority {p}
          {value === p && <Icon name="check" className="ml-auto" />}
        </button>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------- labels
export function LabelMenu({ value, onChange }: { value: string[]; onChange: (l: string[]) => void }) {
  const s = useStore();
  const [q, setQ] = useState('');
  const list = s.labels.filter((l) => l.name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.order - b.order);
  const exact = s.labels.some((l) => l.name.toLowerCase() === q.trim().toLowerCase());
  const toggle = (name: string) => onChange(value.includes(name) ? value.filter((x) => x !== name) : [...value, name]);
  return (
    <div className="menu">
      <input autoFocus className="input" placeholder="Type a label" value={q} onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && q.trim()) {
            if (!exact) addLabel({ name: q.trim() });
            toggle(q.trim());
            setQ('');
          }
        }} />
      <div className="menu-scroll">
        {list.map((l) => (
          <label key={l.id} className="menu-item">
            <input type="checkbox" checked={value.includes(l.name)} onChange={() => toggle(l.name)} />
            <span style={{ color: l.color }}><Icon name="label" size={16} /></span> {l.name}
          </label>
        ))}
        {q.trim() && !exact && (
          <button type="button" className="menu-item" onClick={() => { addLabel({ name: q.trim() }); toggle(q.trim()); setQ(''); }}>
            <Icon name="plus" /> Create “{q.trim()}”
          </button>
        )}
        {!list.length && !q && <div className="muted pad">No labels yet — type to create one</div>}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- project / section
export function ProjectMenu({ projectId, sectionId, onChange }: { projectId: string; sectionId: string | null; onChange: (p: string, s: string | null) => void }) {
  const s = useStore();
  const [q, setQ] = useState('');
  const rows: { id: string; section: string | null; name: string; depth: number; color: string }[] = [];
  const walk = (parent: string | null, depth: number) => {
    s.projects.filter((p) => p.parentId === parent && !p.archived).sort((a, b) => (a.isInbox ? -1 : b.isInbox ? 1 : a.order - b.order)).forEach((p) => {
      rows.push({ id: p.id, section: null, name: p.name, depth, color: p.color });
      s.sections.filter((x) => x.projectId === p.id).sort((a, b) => a.order - b.order).forEach((x) => rows.push({ id: p.id, section: x.id, name: x.name, depth: depth + 1, color: '' }));
      walk(p.id, depth + 1);
    });
  };
  walk(null, 0);
  const shown = rows.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="menu">
      <input autoFocus className="input" placeholder="Type a project name" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="menu-scroll">
        {shown.map((r) => (
          <button key={r.id + (r.section ?? '')} type="button" className={`menu-item${r.id === projectId && r.section === sectionId ? ' active' : ''}`} style={{ paddingLeft: 10 + r.depth * 16 }} onClick={() => onChange(r.id, r.section)}>
            {r.section ? <Icon name="section" size={15} /> : <span style={{ color: r.color }}><Icon name={r.id === 'inbox' ? 'inbox' : 'hash'} size={16} /></span>}
            {r.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ColorSelect({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  return (
    <div className="color-row">
      {['#8a8f98', '#e5484d', '#f76b15', '#ffb224', '#99d52a', '#30a46c', '#12a594', '#05a2c2', '#0090ff', '#4f46e5', '#8e4ec6', '#e93d82', '#a07553', '#475569'].map((c) => (
        <button key={c} type="button" className={`swatch${c === value ? ' sel' : ''}`} style={{ background: c }} onClick={() => onChange(c)} aria-label={c} />
      ))}
    </div>
  );
}

export function isoInputValue(d: string | null) {
  return d ?? '';
}
export { toISO };
