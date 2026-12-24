import { useMemo, useState, type ReactNode } from 'react';
import type { Task } from '../types';
import { addDays, DAY_NAMES, formatLongDate, fromISO, MONTH_NAMES, startOfWeek, today, weekday } from '../lib/dates';
import { compileFilter } from '../lib/filter';
import { sortTasks } from '../lib/views';
import {
  addFilter, addLabel, addProject, deleteFilter, deleteLabel, deleteProject, exportCsv, exportTemplate, setViewOptions,
  updateFilter, updateLabel, updateProject, updateTask, useStore, viewOptionsFor, addComment, deleteComment,
} from '../store';
import { useApp } from './ctx';
import { Icon } from './icons';
import { CalendarView, Empty, GroupedList, ProjectBoard, SectionedList, TableView, TaskView, ViewMenu } from './Layouts';
import { ColorSelect, PopButton } from './pickers';
import { QuickAdd } from './QuickAdd';
import { AddTaskRow, dropToEnd, TaskTree } from './TaskItem';
import { Comments } from './TaskDetail';

export function Page({ title, icon, actions, children, sub }: { title: ReactNode; icon?: ReactNode; actions?: ReactNode; children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="page">
      <header className="page-head">
        <h1>{icon}{title}</h1>
        <span className="grow" />
        {actions}
      </header>
      {sub && <div className="page-sub">{sub}</div>}
      {children}
    </div>
  );
}

export function download(name: string, text: string, type = 'application/json') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ---------------------------------------------------------------- Inbox / Project
export function ProjectPage({ id }: { id: string }) {
  const s = useStore();
  const app = useApp();
  const p = s.projects.find((x) => x.id === id);
  const [editing, setEditing] = useState(false);
  const [showComments, setShowComments] = useState(false);
  if (!p) return <Page title="Not found"><Empty text="This project no longer exists." /></Page>;
  const key = `project:${id}`;
  const v = viewOptionsFor(key);
  const tasks = s.tasks.filter((t) => t.projectId === id && (v.showCompleted || !t.completed));
  const open = s.tasks.filter((t) => t.projectId === id && !t.completed).length;
  return (
    <Page
      title={p.name}
      icon={p.isInbox ? <Icon name="inbox" size={22} /> : <span className="dot big" style={{ background: p.color }} />}
      sub={<span className="muted">{open} open task{open === 1 ? '' : 's'}{p.archived && ' · archived'}</span>}
      actions={
        <>
          <button type="button" className="btn ghost" onClick={() => setShowComments(!showComments)}><Icon name="comment" size={16} /> {p.comments.length || ''}</button>
          <ViewMenu viewKey={key} grouping={false} />
          <PopButton width={240} className="icon-btn" label={<Icon name="more" />}>
            {(close) => (
              <div className="menu">
                {!p.isInbox && <button type="button" className="menu-item" onClick={() => { setEditing(true); close(); }}><Icon name="edit" /> Edit project</button>}
                {!p.isInbox && <button type="button" className="menu-item" onClick={() => { updateProject(id, { favorite: !p.favorite }); close(); }}><Icon name="star" /> {p.favorite ? 'Remove from favorites' : 'Add to favorites'}</button>}
                <button type="button" className="menu-item" onClick={() => { app.quickAdd({ projectId: id }); close(); }}><Icon name="plus" /> Add task</button>
                <button type="button" className="menu-item" onClick={() => { download(`${p.name}.template.json`, exportTemplate(id)); close(); }}><Icon name="copy" /> Export as template</button>
                <button type="button" className="menu-item" onClick={() => { download(`${p.name}.csv`, exportCsv(id), 'text/csv'); close(); }}><Icon name="table" /> Export as CSV</button>
                <button type="button" className="menu-item" onClick={() => { app.go(`activity:${id}`); close(); }}><Icon name="activity" /> Activity log</button>
                {!p.isInbox && <button type="button" className="menu-item" onClick={() => { updateProject(id, { archived: !p.archived }); close(); }}><Icon name="archive" /> {p.archived ? 'Unarchive' : 'Archive'}</button>}
                {!p.isInbox && <button type="button" className="menu-item danger" onClick={() => { if (confirm(`Delete “${p.name}” and all its tasks?`)) { deleteProject(id); app.go('inbox'); } close(); }}><Icon name="trash" /> Delete project</button>}
              </div>
            )}
          </PopButton>
        </>
      }
    >
      {editing && <ProjectForm id={id} onClose={() => setEditing(false)} />}
      {showComments && <div className="project-comments"><Comments comments={p.comments} onAdd={(c) => addComment(null, id, c)} onDelete={(cid) => deleteComment(null, id, cid)} /></div>}
      {v.layout === 'list' && <SectionedList projectId={id} v={v} />}
      {v.layout === 'board' && <ProjectBoard projectId={id} v={v} />}
      {v.layout === 'calendar' && <CalendarView tasks={tasks} defaults={{ projectId: id }} />}
      {v.layout === 'table' && <TableView tasks={sortTasks(tasks, v, s)} />}
      {v.layout === 'list' && !tasks.length && <Empty text="Nothing here yet. Add a task to get started." />}
    </Page>
  );
}

export function ProjectForm({ id, parentId, onClose }: { id?: string; parentId?: string | null; onClose: () => void }) {
  const s = useStore();
  const app = useApp();
  const p = s.projects.find((x) => x.id === id);
  const [name, setName] = useState(p?.name ?? '');
  const [color, setColor] = useState(p?.color ?? '#4f46e5');
  const [parent, setParent] = useState<string | null>(p?.parentId ?? parentId ?? null);
  const [fav, setFav] = useState(p?.favorite ?? false);
  const [layout, setLayout] = useState(viewOptionsFor(`project:${id}`).layout);
  const save = () => {
    if (!name.trim()) return;
    if (p) { updateProject(p.id, { name: name.trim(), color, parentId: parent, favorite: fav }); setViewOptions(`project:${p.id}`, { layout }); }
    else { const np = addProject({ name: name.trim(), color, parentId: parent, favorite: fav }); setViewOptions(`project:${np.id}`, { layout }); app.go(`project:${np.id}`); }
    onClose();
  };
  const candidates = s.projects.filter((x) => !x.isInbox && !x.archived && x.id !== id);
  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal form" onSubmit={(e) => { e.preventDefault(); save(); }} onKeyDown={(e) => e.key === 'Escape' && onClose()}>
        <h2>{p ? 'Edit project' : 'Add project'}</h2>
        <label>Name<input autoFocus className="input" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} /></label>
        <label>Color</label><ColorSelect value={color} onChange={setColor} />
        <label>Parent project
          <select className="input" value={parent ?? ''} onChange={(e) => setParent(e.target.value || null)}>
            <option value="">No parent</option>
            {candidates.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </label>
        <label className="opt"><span>Add to favorites</span><input type="checkbox" checked={fav} onChange={(e) => setFav(e.target.checked)} /></label>
        <label>Layout</label>
        <div className="seg">
          {(['list', 'board', 'calendar', 'table'] as const).map((l) => <button key={l} type="button" className={layout === l ? 'on' : ''} onClick={() => setLayout(l)}><Icon name={l === 'calendar' ? 'calendar' : l} /> <small>{l}</small></button>)}
        </div>
        <div className="row end"><button type="button" className="btn" onClick={onClose}>Cancel</button><button className="btn primary" disabled={!name.trim()}>{p ? 'Save' : 'Add'}</button></div>
      </form>
    </div>
  );
}

// ---------------------------------------------------------------- Today
export function TodayPage() {
  const s = useStore();
  const [adding, setAdding] = useState(false);
  const t0 = today();
  const key = 'today';
  const v = viewOptionsFor(key);
  const overdue = s.tasks.filter((t) => !t.completed && t.due && t.due.date < t0);
  const todays = s.tasks.filter((t) => t.due?.date === t0 && (!t.completed || v.showCompleted));
  const doneToday = s.completions[t0] ?? 0;
  const goal = s.settings.dailyGoal;
  const sorted = (l: Task[]) => sortTasks(l, v.sortBy === 'manual' ? { ...v, sortBy: 'date' } : v, s);
  const reschedule = () => overdue.forEach((t) => updateTask(t.id, { due: { ...t.due!, date: t0 } }));
  return (
    <Page
      title="Today"
      sub={
        <span className="muted">
          {formatLongDate(t0)} · {todays.filter((t) => !t.completed).length + overdue.length} tasks
          {s.settings.pointsOn && goal > 0 && <> · <b className={doneToday >= goal ? 'ok' : ''}>{doneToday}/{goal}</b> daily goal</>}
        </span>
      }
      actions={<ViewMenu viewKey={key} layouts={['list', 'board', 'table']} />}
    >
      {v.layout !== 'list' ? (
        <TaskView tasks={[...overdue, ...todays]} viewKey={key} defaults={{ due: { date: t0, time: null, recurrence: null } }} />
      ) : (
        <div className="list">
          {overdue.length > 0 && (
            <div className="group">
              <h3 className="group-title">Overdue <span className="grow" /><button type="button" className="link" onClick={reschedule}>Reschedule to today</button></h3>
              <TaskTree tasks={sorted(overdue)} showProject />
            </div>
          )}
          <div className="group" {...dropToEnd({ projectId: '', sectionId: null })}>
            {overdue.length > 0 && <h3 className="group-title">{formatLongDate(t0)} · Today</h3>}
            {v.groupBy === 'none' ? <TaskTree tasks={sorted(todays)} showProject /> : <GroupedList tasks={todays} v={v} defaults={{ due: { date: t0, time: null, recurrence: null } }} showProject />}
            {adding ? <QuickAdd defaults={{ due: { date: t0, time: null, recurrence: null } }} onCancel={() => setAdding(false)} /> : v.groupBy === 'none' && <AddTaskRow onClick={() => setAdding(true)} />}
          </div>
          {!overdue.length && !todays.filter((t) => !t.completed).length && <Empty text={doneToday ? `You completed ${doneToday} task${doneToday > 1 ? 's' : ''} today. Enjoy the rest of your day!` : 'Your day is clear. Add a task or enjoy the calm.'} />}
        </div>
      )}
    </Page>
  );
}

// ---------------------------------------------------------------- Upcoming
export function UpcomingPage() {
  const s = useStore();
  const key = 'upcoming';
  const v = viewOptionsFor(key);
  const t0 = today();
  const [weekStart, setWeekStart] = useState(startOfWeek(t0, s.settings.startOfWeek));
  const [addingOn, setAddingOn] = useState<string | null>(null);
  const open = s.tasks.filter((t) => t.due && (!t.completed || v.showCompleted));
  const overdue = open.filter((t) => !t.completed && t.due!.date < t0);
  const days = Array.from({ length: 21 }, (_, i) => addDays(weekStart < t0 ? t0 : weekStart, i));
  const ws = fromISO(weekStart);
  return (
    <Page title="Upcoming" actions={<ViewMenu viewKey={key} layouts={['list', 'calendar']} grouping={false} />}>
      {v.layout === 'calendar' ? (
        <CalendarView tasks={open} defaults={{}} />
      ) : (
        <>
          <div className="week-strip">
            <b>{MONTH_NAMES[ws.getMonth()]} {ws.getFullYear()}</b>
            <span className="grow" />
            <button type="button" className="icon-btn" disabled={weekStart <= t0} onClick={() => setWeekStart(addDays(weekStart, -7))}><Icon name="left" /></button>
            <button type="button" className="btn ghost" onClick={() => setWeekStart(startOfWeek(t0, s.settings.startOfWeek))}>Today</button>
            <button type="button" className="icon-btn" onClick={() => setWeekStart(addDays(weekStart, 7))}><Icon name="chevron" /></button>
          </div>
          <div className="week-days">
            {Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)).map((d) => (
              <a key={d} href={`#day-${d}`} className={`wd${d === t0 ? ' today' : ''}${d < t0 ? ' past' : ''}`}>
                <small>{DAY_NAMES[weekday(d)].slice(0, 3)}</small><b>{fromISO(d).getDate()}</b>
                {open.some((t) => t.due!.date === d && !t.completed) && <span className="wd-dot" />}
              </a>
            ))}
          </div>
          <div className="list">
            {overdue.length > 0 && weekStart <= t0 && (
              <div className="group"><h3 className="group-title">Overdue</h3><TaskTree tasks={sortTasks(overdue, { ...v, sortBy: 'date' }, s)} showProject /></div>
            )}
            {days.map((d) => {
              const list = sortTasks(open.filter((t) => t.due!.date === d), { ...v, sortBy: v.sortBy === 'manual' ? 'date' : v.sortBy }, s);
              const due = { date: d, time: null, recurrence: null };
              return (
                <div key={d} id={`day-${d}`} className="group" {...dropToEnd({ projectId: '', sectionId: null, due })}>
                  <h3 className="group-title">{formatLongDate(d)}{d === t0 ? ' · Today' : d === addDays(t0, 1) ? ' · Tomorrow' : ''}</h3>
                  <TaskTree tasks={list} showProject />
                  {addingOn === d ? <QuickAdd defaults={{ due }} onCancel={() => setAddingOn(null)} /> : <AddTaskRow onClick={() => setAddingOn(d)} />}
                </div>
              );
            })}
            <button type="button" className="btn ghost full" onClick={() => setWeekStart(addDays(weekStart, 21))}>Show later</button>
          </div>
        </>
      )}
    </Page>
  );
}

// ---------------------------------------------------------------- Labels & filters
export function LabelPage({ id }: { id: string }) {
  const s = useStore();
  const l = s.labels.find((x) => x.id === id);
  if (!l) return <Page title="Not found"><Empty text="This label no longer exists." /></Page>;
  const key = `label:${id}`;
  const tasks = s.tasks.filter((t) => t.labels.includes(l.name));
  return (
    <Page title={l.name} icon={<span style={{ color: l.color }}><Icon name="label" size={22} /></span>} actions={<ViewMenu viewKey={key} />}>
      <TaskView tasks={tasks} viewKey={key} defaults={{ labels: [l.name] }} emptyText={`No tasks with @${l.name} yet.`} />
    </Page>
  );
}

export function FilterPage({ id }: { id: string }) {
  const s = useStore();
  const f = s.filters.find((x) => x.id === id);
  const [edit, setEdit] = useState(false);
  const parts = useMemo(() => (f ? compileFilter(f.query, s) : []), [f, s]);
  if (!f) return <Page title="Not found"><Empty text="This filter no longer exists." /></Page>;
  const key = `filter:${id}`;
  const v = viewOptionsFor(key);
  return (
    <Page title={f.name} icon={<span style={{ color: f.color }}><Icon name="filter" size={22} /></span>} sub={<code className="query">{f.query}</code>}
      actions={<><button type="button" className="btn ghost" onClick={() => setEdit(true)}><Icon name="edit" size={16} /> Edit</button><ViewMenu viewKey={key} /></>}>
      {edit && <FilterForm id={id} onClose={() => setEdit(false)} />}
      {parts.map((p, i) => {
        const tasks = s.tasks.filter((t) => (v.showCompleted || !t.completed) && p.pred(t));
        return (
          <div key={i}>
            {parts.length > 1 && <h2 className="group-title big">{p.name}</h2>}
            <TaskView tasks={tasks} viewKey={key} defaults={{}} emptyText="No tasks match this filter." />
          </div>
        );
      })}
    </Page>
  );
}

export function FilterForm({ id, onClose }: { id?: string; onClose: () => void }) {
  const s = useStore();
  const app = useApp();
  const f = s.filters.find((x) => x.id === id);
  const [name, setName] = useState(f?.name ?? '');
  const [query, setQuery] = useState(f?.query ?? '');
  const [color, setColor] = useState(f?.color ?? '#4f46e5');
  const [fav, setFav] = useState(f?.favorite ?? false);
  const count = useMemo(() => {
    try { return compileFilter(query || 'none', s).reduce((n, p) => n + s.tasks.filter((t) => !t.completed && p.pred(t)).length, 0); } catch { return 0; }
  }, [query, s]);
  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal form" onKeyDown={(e) => e.key === 'Escape' && onClose()} onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim() || !query.trim()) return;
        if (f) updateFilter(f.id, { name: name.trim(), query, color, favorite: fav });
        else { const nf = addFilter({ name: name.trim(), query, color, favorite: fav }); app.go(`filter:${nf.id}`); }
        onClose();
      }}>
        <h2>{f ? 'Edit filter' : 'Add filter'}</h2>
        <label>Name<input autoFocus className="input" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Query<input className="input mono" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="(today | overdue) & #Work" /></label>
        <div className="muted small">{query ? `${count} open task(s) match` : ''}</div>
        <details className="help"><summary>Query syntax</summary>
          <p><code>today</code> <code>tomorrow</code> <code>overdue</code> <code>7 days</code> <code>no date</code> <code>no time</code> <code>no deadline</code> <code>recurring</code> <code>subtask</code> <code>no labels</code> <code>p1</code>…<code>p4</code> <code>#Project</code> <code>##Project</code> (with sub-projects) <code>/Section</code> <code>@label</code> <code>@home*</code> <code>search: words</code> <code>due before: next week</code> <code>deadline after: today</code> <code>date: dec 24</code></p>
          <p>Combine with <code>&amp;</code> (and), <code>|</code> (or), <code>!</code> (not), parentheses; separate lists with commas: <code>today, overdue</code>.</p>
        </details>
        <label>Color</label><ColorSelect value={color} onChange={setColor} />
        <label className="opt"><span>Add to favorites</span><input type="checkbox" checked={fav} onChange={(e) => setFav(e.target.checked)} /></label>
        <div className="row end"><button type="button" className="btn" onClick={onClose}>Cancel</button><button className="btn primary" disabled={!name.trim() || !query.trim()}>{f ? 'Save' : 'Add'}</button></div>
      </form>
    </div>
  );
}

function LabelForm({ id, onClose }: { id?: string; onClose: () => void }) {
  const s = useStore();
  const l = s.labels.find((x) => x.id === id);
  const [name, setName] = useState(l?.name ?? '');
  const [color, setColor] = useState(l?.color ?? '#8a8f98');
  const [fav, setFav] = useState(l?.favorite ?? false);
  const clash = s.labels.some((x) => x.id !== id && x.name.toLowerCase() === name.trim().toLowerCase());
  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal form" onKeyDown={(e) => e.key === 'Escape' && onClose()} onSubmit={(e) => {
        e.preventDefault();
        const n = name.trim().replace(/\s+/g, '_');
        if (!n || clash) return;
        if (l) updateLabel(l.id, { name: n, color, favorite: fav }); else addLabel({ name: n, color, favorite: fav });
        onClose();
      }}>
        <h2>{l ? 'Edit label' : 'Add label'}</h2>
        <label>Name<input autoFocus className="input" value={name} onChange={(e) => setName(e.target.value)} /></label>
        {clash && <div className="error small">A label with this name already exists</div>}
        <label>Color</label><ColorSelect value={color} onChange={setColor} />
        <label className="opt"><span>Add to favorites</span><input type="checkbox" checked={fav} onChange={(e) => setFav(e.target.checked)} /></label>
        <div className="row end"><button type="button" className="btn" onClick={onClose}>Cancel</button><button className="btn primary" disabled={!name.trim() || clash}>{l ? 'Save' : 'Add'}</button></div>
      </form>
    </div>
  );
}

export function FiltersLabelsPage() {
  const s = useStore();
  const app = useApp();
  const [form, setForm] = useState<null | { kind: 'filter' | 'label'; id?: string }>(null);
  const count = (pred: (t: Task) => boolean) => s.tasks.filter((t) => !t.completed && pred(t)).length;
  return (
    <Page title="Filters & Labels">
      {form?.kind === 'filter' && <FilterForm id={form.id} onClose={() => setForm(null)} />}
      {form?.kind === 'label' && <LabelForm id={form.id} onClose={() => setForm(null)} />}
      <div className="fl-head"><h2>My Filters</h2><button type="button" className="icon-btn" title="Add filter" onClick={() => setForm({ kind: 'filter' })}><Icon name="plus" /></button></div>
      <div className="fl-list">
        {[...s.filters].sort((a, b) => a.order - b.order).map((f) => (
          <div key={f.id} className="fl-row" onClick={() => app.go(`filter:${f.id}`)}>
            <span style={{ color: f.color }}><Icon name="filter" /></span>
            <span className="grow">{f.name} <code className="muted small">{f.query}</code></span>
            <small className="muted">{(() => { try { const ps = compileFilter(f.query, s); return count((t) => ps.some((p) => p.pred(t))); } catch { return 0; } })()}</small>
            <button type="button" className="icon-btn" onClick={(e) => { e.stopPropagation(); updateFilter(f.id, { favorite: !f.favorite }); }} title="Favorite"><Icon name="star" size={16} fill={f.favorite} /></button>
            <button type="button" className="icon-btn" onClick={(e) => { e.stopPropagation(); setForm({ kind: 'filter', id: f.id }); }}><Icon name="edit" size={16} /></button>
            <button type="button" className="icon-btn danger" onClick={(e) => { e.stopPropagation(); if (confirm(`Delete filter “${f.name}”?`)) deleteFilter(f.id); }}><Icon name="trash" size={16} /></button>
          </div>
        ))}
        {!s.filters.length && <div className="muted pad">No filters yet</div>}
      </div>
      <div className="fl-head"><h2>Labels</h2><button type="button" className="icon-btn" title="Add label" onClick={() => setForm({ kind: 'label' })}><Icon name="plus" /></button></div>
      <div className="fl-list">
        {[...s.labels].sort((a, b) => a.order - b.order).map((l) => (
          <div key={l.id} className="fl-row" onClick={() => app.go(`label:${l.id}`)}>
            <span style={{ color: l.color }}><Icon name="label" /></span>
            <span className="grow">{l.name}</span>
            <small className="muted">{count((t) => t.labels.includes(l.name))}</small>
            <button type="button" className="icon-btn" onClick={(e) => { e.stopPropagation(); updateLabel(l.id, { favorite: !l.favorite }); }} title="Favorite"><Icon name="star" size={16} fill={l.favorite} /></button>
            <button type="button" className="icon-btn" onClick={(e) => { e.stopPropagation(); setForm({ kind: 'label', id: l.id }); }}><Icon name="edit" size={16} /></button>
            <button type="button" className="icon-btn danger" onClick={(e) => { e.stopPropagation(); if (confirm(`Delete label “${l.name}”? It will be removed from all tasks.`)) deleteLabel(l.id); }}><Icon name="trash" size={16} /></button>
          </div>
        ))}
        {!s.labels.length && <div className="muted pad">No labels yet. Add one here or type @label in Quick Add.</div>}
      </div>
    </Page>
  );
}

// ---------------------------------------------------------------- Search
export function SearchPage() {
  const s = useStore();
  const [q, setQ] = useState('');
  const [incDone, setIncDone] = useState(true);
  const ql = q.trim().toLowerCase();
  const hits = ql ? s.tasks.filter((t) => (incDone || !t.completed) && (t.content.toLowerCase().includes(ql) || t.description.toLowerCase().includes(ql) || t.comments.some((c) => c.text.toLowerCase().includes(ql)))) : [];
  const projects = ql ? s.projects.filter((p) => p.name.toLowerCase().includes(ql)) : [];
  const labels = ql ? s.labels.filter((p) => p.name.toLowerCase().includes(ql)) : [];
  const app = useApp();
  return (
    <Page title="Search">
      <div className="search-box">
        <Icon name="search" />
        <input autoFocus placeholder="Search tasks, comments, projects, labels" value={q} onChange={(e) => setQ(e.target.value)} />
        <label className="small"><input type="checkbox" checked={incDone} onChange={(e) => setIncDone(e.target.checked)} /> Include completed</label>
      </div>
      {projects.length > 0 && <div className="chips">{projects.map((p) => <button key={p.id} type="button" className="chip" onClick={() => app.go(p.isInbox ? 'inbox' : `project:${p.id}`)}><span className="dot" style={{ background: p.color }} /> {p.name}</button>)}</div>}
      {labels.length > 0 && <div className="chips">{labels.map((l) => <button key={l.id} type="button" className="chip" onClick={() => app.go(`label:${l.id}`)}><Icon name="label" size={14} /> {l.name}</button>)}</div>}
      <div className="list">
        {hits.length > 0 && <h3 className="group-title">Tasks <small className="muted">{hits.length}</small></h3>}
        <TaskTree tasks={hits} showProject />
        {ql && !hits.length && !projects.length && !labels.length && <Empty text={`No results for “${q}”`} />}
      </div>
    </Page>
  );
}

// ---------------------------------------------------------------- Completed & Activity
export function CompletedPage() {
  const s = useStore();
  const [project, setProject] = useState('');
  const done = s.tasks.filter((t) => t.completed && (!project || t.projectId === project)).sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0));
  const recurringDone = s.activity.filter((a) => a.type === 'completed' && (!project || a.projectId === project));
  const byDay = new Map<string, typeof recurringDone>();
  for (const a of recurringDone) {
    const d = new Date(a.at);
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    (byDay.get(k) ?? byDay.set(k, []).get(k)!).push(a);
  }
  const [tab, setTab] = useState<'tasks' | 'log'>('log');
  return (
    <Page title="Completed" actions={
      <select className="input slim" value={project} onChange={(e) => setProject(e.target.value)}>
        <option value="">All projects</option>
        {s.projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
    }>
      <div className="seg small"><button type="button" className={tab === 'log' ? 'on' : ''} onClick={() => setTab('log')}>By day</button><button type="button" className={tab === 'tasks' ? 'on' : ''} onClick={() => setTab('tasks')}>Completed tasks ({done.length})</button></div>
      {tab === 'tasks' ? (
        <div className="list"><TaskTree tasks={done} showProject />{!done.length && <Empty text="Completed tasks show up here." />}</div>
      ) : (
        <div className="list">
          {[...byDay.entries()].map(([d, list]) => (
            <div key={d} className="group">
              <h3 className="group-title">{formatLongDate(d)}{d === today() ? ' · Today' : ''} <small className="muted">{list.length}</small></h3>
              {list.map((a) => (
                <div key={a.id} className="log-row"><span className="check done small"><Icon name="check" size={10} /></span>{a.text}
                  <small className="muted ml-auto">{s.projects.find((p) => p.id === a.projectId)?.name} · {new Date(a.at).toLocaleTimeString([], { timeStyle: 'short' })}</small></div>
              ))}
            </div>
          ))}
          {!byDay.size && <Empty text="Complete a task and it will be logged here." />}
        </div>
      )}
    </Page>
  );
}

const ACT_LABEL: Record<string, string> = {
  added: 'added', completed: 'completed', uncompleted: 'reopened', updated: 'updated', deleted: 'deleted', commented: 'commented on',
  project_added: 'created project', project_archived: 'archived project', project_deleted: 'deleted project',
};
export function ActivityPage({ projectId }: { projectId?: string }) {
  const s = useStore();
  const [proj, setProj] = useState(projectId ?? '');
  const [type, setType] = useState('');
  const list = s.activity.filter((a) => (!proj || a.projectId === proj) && (!type || a.type === type)).slice(0, 500);
  let last = '';
  return (
    <Page title="Activity" actions={
      <>
        <select className="input slim" value={proj} onChange={(e) => setProj(e.target.value)}>
          <option value="">All projects</option>
          {s.projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <select className="input slim" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All events</option>
          {Object.entries(ACT_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </>
    }>
      <div className="list">
        {list.map((a) => {
          const d = new Date(a.at).toDateString();
          const head = d !== last ? ((last = d), <h3 key={'h' + a.id} className="group-title">{d}</h3>) : null;
          return (
            <div key={a.id}>
              {head}
              <div className="log-row"><Icon name={a.type === 'completed' ? 'done' : a.type === 'deleted' ? 'trash' : a.type === 'commented' ? 'comment' : 'edit'} size={15} />
                <span>You {ACT_LABEL[a.type]} <b>{a.text}</b></span>
                <small className="muted ml-auto">{s.projects.find((p) => p.id === a.projectId)?.name} · {new Date(a.at).toLocaleTimeString([], { timeStyle: 'short' })}</small>
              </div>
            </div>
          );
        })}
        {!list.length && <Empty text="No activity yet." />}
      </div>
    </Page>
  );
}
