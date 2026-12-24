import { useState } from 'react';
import type { Section, Task, ViewOptions } from '../types';
import { addDays, addMonths, DAY_NAMES, formatDuration, formatLongDate, fromISO, MONTH_NAMES, startOfWeek, today } from '../lib/dates';
import { groupTasks, sortTasks } from '../lib/views';
import { addSection, deleteSection, moveTaskTo, setViewOptions, updateSection, updateTask, useStore, viewOptionsFor } from '../store';
import { useApp, type QuickAddDefaults } from './ctx';
import { Icon } from './icons';
import { PopButton, PRIORITY_COLORS } from './pickers';
import { QuickAdd } from './QuickAdd';
import { AddTaskRow, Checkbox, DRAG_MIME, dropToEnd, TaskMeta, TaskTree } from './TaskItem';

// ---------------------------------------------------------------- view options
export function ViewMenu({ viewKey, layouts = ['list', 'board', 'calendar', 'table'], grouping = true }: { viewKey: string; layouts?: ViewOptions['layout'][]; grouping?: boolean }) {
  useStore();
  const v = viewOptionsFor(viewKey);
  const set = (p: Partial<ViewOptions>) => setViewOptions(viewKey, p);
  const icons: Record<string, string> = { list: 'list', board: 'board', calendar: 'calendar', table: 'table' };
  return (
    <PopButton width={280} className="btn ghost" label={<><Icon name="settings" size={16} /> View</>}>
      {() => (
        <div className="menu pad view-menu">
          {layouts.length > 1 && (
            <div className="seg">
              {layouts.map((l) => (
                <button key={l} type="button" className={v.layout === l ? 'on' : ''} onClick={() => set({ layout: l })}>
                  <Icon name={icons[l]} /> <small>{l[0].toUpperCase() + l.slice(1)}</small>
                </button>
              ))}
            </div>
          )}
          <label className="opt"><span>Completed tasks</span><input type="checkbox" checked={v.showCompleted} onChange={(e) => set({ showCompleted: e.target.checked })} /></label>
          {grouping && (
            <label className="opt"><span>Grouping</span>
              <select value={v.groupBy} onChange={(e) => set({ groupBy: e.target.value as ViewOptions['groupBy'] })}>
                <option value="none">None</option><option value="date">Date</option><option value="deadline">Deadline</option>
                <option value="priority">Priority</option><option value="label">Label</option><option value="project">Project</option>
              </select>
            </label>
          )}
          <label className="opt"><span>Sorting</span>
            <select value={v.sortBy} onChange={(e) => set({ sortBy: e.target.value as ViewOptions['sortBy'] })}>
              <option value="manual">Manual</option><option value="date">Date</option><option value="deadline">Deadline</option>
              <option value="priority">Priority</option><option value="name">Name</option><option value="added">Date added</option><option value="project">Project</option>
            </select>
          </label>
          {v.sortBy !== 'manual' && (
            <label className="opt"><span>Direction</span>
              <select value={v.sortDir} onChange={(e) => set({ sortDir: e.target.value as ViewOptions['sortDir'] })}>
                <option value="asc">Ascending</option><option value="desc">Descending</option>
              </select>
            </label>
          )}
        </div>
      )}
    </PopButton>
  );
}

// ---------------------------------------------------------------- generic task view (labels, filters, search …)
export function TaskView({ tasks, viewKey, defaults, showProject = true, emptyText }: { tasks: Task[]; viewKey: string; defaults: QuickAddDefaults; showProject?: boolean; emptyText?: string }) {
  const s = useStore();
  const v = viewOptionsFor(viewKey);
  const visible = tasks.filter((t) => v.showCompleted || !t.completed);
  if (v.layout === 'board') return <Board tasks={visible} groups={groupTasks(sortTasks(visible, v, s), { ...v, groupBy: v.groupBy === 'none' ? 'priority' : v.groupBy }, s)} defaults={defaults} />;
  if (v.layout === 'calendar') return <CalendarView tasks={visible} defaults={defaults} />;
  if (v.layout === 'table') return <TableView tasks={sortTasks(visible, v, s)} />;
  return <GroupedList tasks={visible} v={v} defaults={defaults} showProject={showProject} emptyText={emptyText} />;
}

export function GroupedList({ tasks, v, defaults, showProject, emptyText }: { tasks: Task[]; v: ViewOptions; defaults: QuickAddDefaults; showProject?: boolean; emptyText?: string }) {
  const s = useStore();
  const [adding, setAdding] = useState(false);
  const groups = groupTasks(sortTasks(tasks, v, s), v, s);
  return (
    <div className="list">
      {groups.map((g) => (
        <div key={g.key} className="group">
          {g.title && <h3 className="group-title">{g.title} <small className="muted">{g.tasks.length}</small></h3>}
          <TaskTree tasks={g.tasks} showProject={showProject} draggable={v.sortBy === 'manual' && v.groupBy === 'none'} />
        </div>
      ))}
      {adding ? <QuickAdd defaults={defaults} onCancel={() => setAdding(false)} /> : <AddTaskRow onClick={() => setAdding(true)} />}
      {!tasks.length && emptyText && <Empty text={emptyText} />}
    </div>
  );
}

export function Empty({ text }: { text: string }) {
  return (
    <div className="empty">
      <svg viewBox="0 0 120 90" width="160" aria-hidden="true"><rect x="20" y="15" width="80" height="60" rx="10" fill="var(--accent-soft)" /><path d="M42 46l12 12 24-26" fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <p>{text}</p>
    </div>
  );
}

// ---------------------------------------------------------------- project list with sections
export function SectionedList({ projectId, v }: { projectId: string; v: ViewOptions }) {
  const s = useStore();
  const [addingIn, setAddingIn] = useState<string | null>(null);
  const [newSectionAt, setNewSectionAt] = useState<number | null>(null);
  const sections = s.sections.filter((x) => x.projectId === projectId).sort((a, b) => a.order - b.order);
  const all = s.tasks.filter((t) => t.projectId === projectId && (v.showCompleted || !t.completed));
  const forSection = (sid: string | null) => sortTasks(all.filter((t) => t.sectionId === sid), v, s);
  const draggable = v.sortBy === 'manual';

  const sectionAdder = (order: number) =>
    newSectionAt === order ? (
      <NameForm placeholder="Name this section" onCancel={() => setNewSectionAt(null)} onSave={(name) => {
        // shift following sections
        sections.filter((x) => x.order >= order).forEach((x) => updateSection(x.id, { order: x.order + 1 }));
        addSection(projectId, name, order);
        setNewSectionAt(null);
      }} />
    ) : (
      <button type="button" className="add-section" onClick={() => setNewSectionAt(order)}><span>Add section</span></button>
    );

  return (
    <div className="list">
      <div {...dropToEnd({ projectId, sectionId: null })}>
        <TaskTree tasks={forSection(null)} allTasks={all} draggable={draggable} />
        {addingIn === '' ? <QuickAdd defaults={{ projectId, sectionId: null }} onCancel={() => setAddingIn(null)} /> : <AddTaskRow onClick={() => setAddingIn('')} />}
      </div>
      {sectionAdder(0)}
      {sections.map((sec, i) => (
        <div key={sec.id}>
          <SectionHeader section={sec} count={forSection(sec.id).filter((t) => !t.completed).length} />
          {!sec.collapsed && (
            <div {...dropToEnd({ projectId, sectionId: sec.id })} className="section-body">
              <TaskTree tasks={forSection(sec.id)} allTasks={all} draggable={draggable} />
              {addingIn === sec.id ? <QuickAdd defaults={{ projectId, sectionId: sec.id }} onCancel={() => setAddingIn(null)} /> : <AddTaskRow onClick={() => setAddingIn(sec.id)} />}
            </div>
          )}
          {sectionAdder(i + 1)}
        </div>
      ))}
    </div>
  );
}

function SectionHeader({ section, count }: { section: Section; count: number }) {
  const [editing, setEditing] = useState(false);
  if (editing) return <NameForm initial={section.name} onCancel={() => setEditing(false)} onSave={(name) => { updateSection(section.id, { name }); setEditing(false); }} />;
  return (
    <div className="section-head" {...dropToEnd({ projectId: section.projectId, sectionId: section.id })}>
      <button type="button" className={`collapse${section.collapsed ? '' : ' open'}`} onClick={() => updateSection(section.id, { collapsed: !section.collapsed })}><Icon name="chevron" size={14} /></button>
      <h3 onDoubleClick={() => setEditing(true)}>{section.name}</h3>
      <small className="muted">{count}</small>
      <span className="grow" />
      <PopButton width={200} className="icon-btn" label={<Icon name="more" size={16} />}>
        {(close) => (
          <div className="menu">
            <button type="button" className="menu-item" onClick={() => { setEditing(true); close(); }}><Icon name="edit" /> Rename</button>
            <button type="button" className="menu-item danger" onClick={() => { if (confirm(`Delete section “${section.name}” and its tasks?`)) deleteSection(section.id); close(); }}><Icon name="trash" /> Delete section</button>
          </div>
        )}
      </PopButton>
    </div>
  );
}

export function NameForm({ initial = '', placeholder = 'Name', onSave, onCancel }: { initial?: string; placeholder?: string; onSave: (v: string) => void; onCancel: () => void }) {
  const [v, setV] = useState(initial);
  return (
    <form className="name-form" onSubmit={(e) => { e.preventDefault(); if (v.trim()) onSave(v.trim()); }}>
      <input autoFocus className="input" placeholder={placeholder} value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && onCancel()} />
      <button type="submit" className="btn primary" disabled={!v.trim()}>Save</button>
      <button type="button" className="btn" onClick={onCancel}>Cancel</button>
    </form>
  );
}

// ---------------------------------------------------------------- board
interface Column { key: string; title: string; tasks: Task[]; sectionId?: string | null; patch?: (t: Task) => Partial<Task> }

export function ProjectBoard({ projectId, v }: { projectId: string; v: ViewOptions }) {
  const s = useStore();
  const [newCol, setNewCol] = useState(false);
  const all = s.tasks.filter((t) => t.projectId === projectId && (v.showCompleted || !t.completed));
  const sections = s.sections.filter((x) => x.projectId === projectId).sort((a, b) => a.order - b.order);
  const roots = (sid: string | null) => sortTasks(all.filter((t) => t.sectionId === sid && !t.parentId), v, s);
  const cols: Column[] = [{ key: 'none', title: '(No section)', tasks: roots(null), sectionId: null }, ...sections.map((x) => ({ key: x.id, title: x.name, tasks: roots(x.id), sectionId: x.id }))];
  return (
    <div className="board">
      {cols.map((c) => <BoardColumn key={c.key} col={c} defaults={{ projectId, sectionId: c.sectionId ?? null }} onDropTask={(id, before) => moveTaskTo(id, { projectId, sectionId: c.sectionId ?? null, beforeId: before })} />)}
      <div className="board-col add-col">
        {newCol ? <NameForm placeholder="Section name" onCancel={() => setNewCol(false)} onSave={(n) => { addSection(projectId, n); setNewCol(false); }} />
          : <button type="button" className="add-section" onClick={() => setNewCol(true)}><span>Add section</span></button>}
      </div>
    </div>
  );
}

export function Board({ groups, defaults }: { tasks: Task[]; groups: { key: string; title: string; tasks: Task[] }[]; defaults: QuickAddDefaults }) {
  const v = groups;
  return (
    <div className="board">
      {v.map((g) => <BoardColumn key={g.key} col={{ ...g }} defaults={defaults} />)}
    </div>
  );
}

function BoardColumn({ col, defaults, onDropTask }: { col: Column; defaults: QuickAddDefaults; onDropTask?: (id: string, beforeId: string | null) => void }) {
  const [adding, setAdding] = useState(false);
  const [over, setOver] = useState(false);
  return (
    <div className={`board-col${over ? ' over' : ''}`}
      onDragOver={(e) => { if (onDropTask && e.dataTransfer.types.includes(DRAG_MIME)) { e.preventDefault(); setOver(true); } }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { setOver(false); const id = e.dataTransfer.getData(DRAG_MIME); if (id && onDropTask) { e.preventDefault(); onDropTask(id, null); } }}>
      <h3 className="board-title">{col.title} <small className="muted">{col.tasks.length}</small></h3>
      {col.tasks.map((t) => <Card key={t.id} task={t} onDropBefore={onDropTask ? (id) => onDropTask(id, t.id) : undefined} />)}
      {adding ? <QuickAdd compact defaults={defaults} onCancel={() => setAdding(false)} /> : <AddTaskRow onClick={() => setAdding(true)} />}
    </div>
  );
}

function Card({ task, onDropBefore }: { task: Task; onDropBefore?: (id: string) => void }) {
  const app = useApp();
  return (
    <div className={`card${task.completed ? ' completed' : ''}`} draggable onClick={() => app.openTask(task.id)}
      onDragStart={(e) => e.dataTransfer.setData(DRAG_MIME, task.id)}
      onDragOver={(e) => onDropBefore && e.dataTransfer.types.includes(DRAG_MIME) && e.preventDefault()}
      onDrop={(e) => { const id = e.dataTransfer.getData(DRAG_MIME); if (id && onDropBefore && id !== task.id) { e.preventDefault(); e.stopPropagation(); onDropBefore(id); } }}>
      <div className="card-top"><Checkbox task={task} /><div className="task-title">{task.content}</div></div>
      {task.description && <div className="task-desc">{task.description.split('\n')[0]}</div>}
      <TaskMeta task={task} />
    </div>
  );
}

// ---------------------------------------------------------------- calendar
export function CalendarView({ tasks, defaults }: { tasks: Task[]; defaults: QuickAddDefaults }) {
  const s = useStore();
  const app = useApp();
  const [mode, setMode] = useState<'month' | 'week'>('month');
  const [anchor, setAnchor] = useState(today());
  const first = mode === 'month' ? startOfWeek(anchor.slice(0, 8) + '01', s.settings.startOfWeek) : startOfWeek(anchor, s.settings.startOfWeek);
  const n = mode === 'month' ? 42 : 7;
  const days = Array.from({ length: n }, (_, i) => addDays(first, i));
  const byDay = new Map<string, Task[]>();
  for (const t of tasks) if (t.due) (byDay.get(t.due.date) ?? byDay.set(t.due.date, []).get(t.due.date)!).push(t);
  const t0 = today();
  const nav = (dir: number) => setAnchor(mode === 'month' ? addMonths(anchor, dir) : addDays(anchor, 7 * dir));
  const a = fromISO(anchor);
  return (
    <div className="calendar">
      <div className="cal-bar">
        <b>{MONTH_NAMES[a.getMonth()]} {a.getFullYear()}</b>
        <span className="grow" />
        <div className="seg small">
          <button type="button" className={mode === 'month' ? 'on' : ''} onClick={() => setMode('month')}>Month</button>
          <button type="button" className={mode === 'week' ? 'on' : ''} onClick={() => setMode('week')}>Week</button>
        </div>
        <button type="button" className="icon-btn" onClick={() => nav(-1)}><Icon name="left" /></button>
        <button type="button" className="btn ghost" onClick={() => setAnchor(t0)}>Today</button>
        <button type="button" className="icon-btn" onClick={() => nav(1)}><Icon name="chevron" /></button>
      </div>
      <div className={`cal-grid ${mode}`}>
        {Array.from({ length: 7 }, (_, i) => <div key={i} className="cal-dow">{DAY_NAMES[(s.settings.startOfWeek + i) % 7].slice(0, 3)}</div>)}
        {days.map((d) => {
          const list = (byDay.get(d) ?? []).sort((x, y) => (x.due!.time ?? '99').localeCompare(y.due!.time ?? '99') || x.priority - y.priority);
          const mins = list.reduce((m, t) => m + (t.duration ?? 0), 0);
          return (
            <div key={d} className={`cal-day${d === t0 ? ' today' : ''}${mode === 'month' && d.slice(0, 7) !== anchor.slice(0, 7) ? ' other' : ''}`}
              onDragOver={(e) => e.dataTransfer.types.includes(DRAG_MIME) && e.preventDefault()}
              onDrop={(e) => {
                const id = e.dataTransfer.getData(DRAG_MIME);
                const t = s.tasks.find((x) => x.id === id);
                if (t) { e.preventDefault(); updateTask(id, { due: { date: d, time: t.due?.time ?? null, recurrence: t.due?.recurrence ?? null } }); }
              }}
              onDoubleClick={() => app.quickAdd({ ...defaults, due: { date: d, time: null, recurrence: null } })}>
              <div className="cal-num">{fromISO(d).getDate()}{mins > 0 && <small className="muted"> · {formatDuration(mins)}</small>}</div>
              {list.slice(0, mode === 'month' ? 4 : 50).map((t) => (
                <div key={t.id} className={`cal-task${t.completed ? ' completed' : ''}`} draggable style={{ borderLeftColor: PRIORITY_COLORS[t.priority] }}
                  onDragStart={(e) => e.dataTransfer.setData(DRAG_MIME, t.id)} onClick={() => app.openTask(t.id)} title={t.content}>
                  {t.due?.time && <small>{t.due.time} </small>}{t.content}
                </div>
              ))}
              {mode === 'month' && list.length > 4 && <small className="muted">+{list.length - 4} more</small>}
            </div>
          );
        })}
      </div>
      <p className="muted small">Drag tasks between days to reschedule. Double-click a day to add a task. Undated: {tasks.filter((t) => !t.due).length}</p>
    </div>
  );
}

// ---------------------------------------------------------------- table
export function TableView({ tasks }: { tasks: Task[] }) {
  const s = useStore();
  const app = useApp();
  return (
    <div className="table-wrap">
      <table className="table">
        <thead><tr><th></th><th>Task</th><th>Date</th><th>Deadline</th><th>Priority</th><th>Duration</th><th>Labels</th><th>Project</th></tr></thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t.id} onClick={() => app.openTask(t.id)} className={t.completed ? 'completed' : ''}>
              <td onClick={(e) => e.stopPropagation()}><Checkbox task={t} /></td>
              <td>{t.parentId && <span className="muted">↳ </span>}{t.content}</td>
              <td>{t.due ? formatLongDate(t.due.date) + (t.due.time ? ` ${t.due.time}` : '') : ''}{t.due?.recurrence && <Icon name="repeat" size={12} />}</td>
              <td>{t.deadline ? formatLongDate(t.deadline) : ''}</td>
              <td><span style={{ color: PRIORITY_COLORS[t.priority] }}><Icon name="flag" size={14} fill={t.priority < 4} /></span> P{t.priority}</td>
              <td>{t.duration ? formatDuration(t.duration) : ''}</td>
              <td>{t.labels.join(', ')}</td>
              <td>{s.projects.find((p) => p.id === t.projectId)?.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
