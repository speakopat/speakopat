import { useRef, useState, type DragEvent, type ReactNode } from 'react';
import type { Task } from '../types';
import { addDays, formatDue, formatDuration, formatLongDate, today } from '../lib/dates';
import { deleteTask, duplicateTask, getState, moveTaskTo, toggleTask, updateTask, useStore } from '../store';
import { useApp } from './ctx';
import { Icon } from './icons';
import { DatePicker, dueClass, Popover, PRIORITY_COLORS, PriorityMenu, ProjectMenu } from './pickers';

export const DRAG_MIME = 'application/x-speakopat-task';

export function Checkbox({ task, onToggle }: { task: Task; onToggle?: () => void }) {
  const [pop, setPop] = useState(false);
  return (
    <button
      type="button"
      className={`check p${task.priority}${task.completed ? ' done' : ''}${pop ? ' pop' : ''}`}
      style={{ ['--pc' as string]: PRIORITY_COLORS[task.priority] }}
      aria-label={task.completed ? 'Mark as not completed' : 'Complete task'}
      onClick={(e) => {
        e.stopPropagation();
        if (!task.completed) { setPop(true); setTimeout(() => { setPop(false); (onToggle ?? (() => toggleTask(task.id)))(); }, 220); }
        else (onToggle ?? (() => toggleTask(task.id)))();
      }}
    >
      <Icon name="check" size={12} />
    </button>
  );
}

export function TaskMeta({ task, showProject }: { task: Task; showProject?: boolean }) {
  const s = useStore();
  const subs = s.tasks.filter((t) => t.parentId === task.id);
  const proj = s.projects.find((p) => p.id === task.projectId);
  const sec = s.sections.find((x) => x.id === task.sectionId);
  const labelColor = (n: string) => s.labels.find((l) => l.name === n)?.color;
  const reminders = task.reminders.length;
  const hasMeta = task.due || task.deadline || task.duration || subs.length || task.comments.length || task.labels.length || showProject || reminders;
  if (!hasMeta) return null;
  return (
    <div className="meta">
      {subs.length > 0 && <span className="m"><Icon name="section" size={13} /> {subs.filter((x) => x.completed).length}/{subs.length}</span>}
      {task.due && (
        <span className={`m ${dueClass(task.due, task.completed)}`}>
          <Icon name={task.due.recurrence ? 'repeat' : 'calendar'} size={13} /> {formatDue(task.due.date, task.due.time)}
        </span>
      )}
      {task.duration && <span className="m"><Icon name="hourglass" size={13} /> {formatDuration(task.duration)}</span>}
      {task.deadline && <span className={`m deadline${task.deadline < today() && !task.completed ? ' overdue' : ''}`}><Icon name="deadline" size={13} /> {formatLongDate(task.deadline)}</span>}
      {reminders > 0 && <span className="m"><Icon name="bell" size={13} /></span>}
      {task.comments.length > 0 && <span className="m"><Icon name="comment" size={13} /> {task.comments.length}</span>}
      {task.labels.map((l) => <span key={l} className="m label" style={{ color: labelColor(l) }}><Icon name="label" size={12} /> {l}</span>)}
      {showProject && proj && <span className="m proj ml-auto">{proj.name}{sec ? ` / ${sec.name}` : ''} <span className="dot" style={{ background: proj.color }} /></span>}
    </div>
  );
}

export function TaskItem({ task, depth = 0, showProject, draggable, hasChildren }: { task: Task; depth?: number; showProject?: boolean; draggable?: boolean; hasChildren?: boolean }) {
  const app = useApp();
  const s = useStore();
  const rowRef = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState<null | 'more' | 'date' | 'prio' | 'move'>(null);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [dragOver, setDragOver] = useState<'before' | 'child' | null>(null);
  const [swipe, setSwipe] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const open = (m: typeof menu, el: HTMLElement | null) => { setAnchor(el); setMenu(m); };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    const id = e.dataTransfer.getData(DRAG_MIME);
    setDragOver(null);
    if (!id || id === task.id) return;
    if (dragOver === 'child') moveTaskTo(id, { projectId: task.projectId, sectionId: task.sectionId, parentId: task.id });
    else moveTaskTo(id, { projectId: task.projectId, sectionId: task.sectionId, parentId: task.parentId, beforeId: task.id });
  };
  const swipeAction = (dir: 'left' | 'right') => {
    const a = dir === 'right' ? s.settings.swipeRight : s.settings.swipeLeft;
    if (a === 'complete') toggleTask(task.id);
    else if (a === 'schedule') open('date', rowRef.current);
    else if (a === 'delete') deleteTask(task.id);
  };

  return (
    <div
      ref={rowRef}
      className={`task${task.completed ? ' completed' : ''}${dragOver ? ` drag-${dragOver}` : ''}`}
      style={{ paddingLeft: 8 + depth * 28, transform: swipe ? `translateX(${swipe}px)` : undefined }}
      draggable={draggable}
      onDragStart={(e) => { e.dataTransfer.setData(DRAG_MIME, task.id); e.dataTransfer.effectAllowed = 'move'; }}
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes(DRAG_MIME)) return;
        e.preventDefault();
        const r = rowRef.current!.getBoundingClientRect();
        setDragOver(draggable && e.clientX - r.left > 80 + depth * 28 && e.clientY > r.top + r.height / 2 ? 'child' : 'before');
      }}
      onDragLeave={() => setDragOver(null)}
      onDrop={onDrop}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchMove={(e) => {
        if (!touch.current) return;
        const dx = e.touches[0].clientX - touch.current.x;
        const dy = e.touches[0].clientY - touch.current.y;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) setSwipe(Math.max(-120, Math.min(120, dx)));
      }}
      onTouchEnd={() => {
        if (swipe > 80) swipeAction('right');
        else if (swipe < -80) swipeAction('left');
        setSwipe(0);
        touch.current = null;
      }}
      onClick={() => app.openTask(task.id)}
    >
      {draggable && <span className="drag-handle"><Icon name="drag" size={14} /></span>}
      {hasChildren ? (
        <button type="button" className={`collapse${task.collapsed ? '' : ' open'}`} onClick={(e) => { e.stopPropagation(); updateTask(task.id, { collapsed: !task.collapsed }, true); }}>
          <Icon name="chevron" size={14} />
        </button>
      ) : <span className="collapse-space" />}
      <Checkbox task={task} />
      <div className="task-body">
        <div className="task-title">{task.content}</div>
        {task.description && <div className="task-desc">{task.description.split('\n')[0]}</div>}
        <TaskMeta task={task} showProject={showProject} />
      </div>
      <div className="task-actions" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="icon-btn" title="Edit" onClick={() => app.openTask(task.id)}><Icon name="edit" size={16} /></button>
        <button type="button" className="icon-btn" title="Set date" onClick={(e) => open('date', e.currentTarget)}><Icon name="calendar" size={16} /></button>
        <button type="button" className="icon-btn" title="Comments" onClick={() => app.openTask(task.id)}><Icon name="comment" size={16} /></button>
        <button type="button" className="icon-btn" title="More" onClick={(e) => open('more', e.currentTarget)}><Icon name="more" size={16} /></button>
      </div>
      {menu && (
        <span onClick={(e) => e.stopPropagation()}>
          <Popover anchor={anchor} width={menu === 'date' ? 300 : 240} onClose={() => setMenu(null)}>
            {menu === 'date' && <DatePicker value={task.due} onChange={(d) => { updateTask(task.id, { due: d }); if (!d || !d.time) setMenu(null); }} />}
            {menu === 'prio' && <PriorityMenu value={task.priority} onChange={(p) => { updateTask(task.id, { priority: p }); setMenu(null); }} />}
            {menu === 'move' && <ProjectMenu projectId={task.projectId} sectionId={task.sectionId} onChange={(p, x) => { moveTaskTo(task.id, { projectId: p, sectionId: x }); setMenu(null); }} />}
            {menu === 'more' && (
              <div className="menu">
                <div className="menu-row">
                  <span className="muted">Date</span>
                  <button type="button" className="icon-btn" title="Today" onClick={() => { updateTask(task.id, { due: { date: today(), time: task.due?.time ?? null, recurrence: task.due?.recurrence ?? null } }); setMenu(null); }}><Icon name="today" /></button>
                  <button type="button" className="icon-btn" title="Tomorrow" onClick={() => { updateTask(task.id, { due: { date: addDays(today(), 1), time: task.due?.time ?? null, recurrence: task.due?.recurrence ?? null } }); setMenu(null); }}><Icon name="sun" /></button>
                  <button type="button" className="icon-btn" title="More dates" onClick={() => setMenu('date')}><Icon name="more" /></button>
                </div>
                <div className="menu-row">
                  <span className="muted">Priority</span>
                  {([1, 2, 3, 4] as const).map((p) => (
                    <button key={p} type="button" className={`icon-btn${task.priority === p ? ' active' : ''}`} style={{ color: PRIORITY_COLORS[p] }} onClick={() => { updateTask(task.id, { priority: p }); setMenu(null); }}><Icon name="flag" fill={p < 4} /></button>
                  ))}
                </div>
                <hr />
                <button type="button" className="menu-item" onClick={() => { app.quickAdd({ projectId: task.projectId, sectionId: task.sectionId, parentId: task.id }); setMenu(null); }}><Icon name="plus" /> Add sub-task</button>
                <button type="button" className="menu-item" onClick={() => setMenu('move')}><Icon name="hash" /> Move to…</button>
                <button type="button" className="menu-item" onClick={() => { duplicateTask(task.id); setMenu(null); }}><Icon name="copy" /> Duplicate</button>
                <button type="button" className="menu-item" onClick={() => { void navigator.clipboard?.writeText(task.content); setMenu(null); }}><Icon name="copy" /> Copy text</button>
                <hr />
                <button type="button" className="menu-item danger" onClick={() => { deleteTask(task.id); setMenu(null); }}><Icon name="trash" /> Delete</button>
              </div>
            )}
          </Popover>
        </span>
      )}
    </div>
  );
}

/** Renders tasks as a tree (sub-tasks nested under parents that are in the list). */
export function TaskTree({ tasks, showProject, draggable, allTasks }: { tasks: Task[]; showProject?: boolean; draggable?: boolean; allTasks?: Task[] }) {
  const pool = allTasks ?? tasks;
  const ids = new Set(pool.map((t) => t.id));
  const roots = tasks.filter((t) => !t.parentId || !ids.has(t.parentId));
  const children = (id: string) => pool.filter((t) => t.parentId === id).sort((a, b) => a.order - b.order);
  const render = (t: Task, depth: number): ReactNode => {
    const kids = children(t.id);
    return (
      <div key={t.id}>
        <TaskItem task={t} depth={depth} showProject={showProject} draggable={draggable} hasChildren={kids.length > 0} />
        {!t.collapsed && kids.map((k) => render(k, depth + 1))}
      </div>
    );
  };
  return <>{roots.map((t) => render(t, 0))}</>;
}

export function AddTaskRow({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="add-task-row" onClick={onClick}>
      <span className="plus"><Icon name="plus" size={16} /></span> Add task
    </button>
  );
}

/** Drop target used for empty sections / end of list. */
export function dropToEnd(target: { projectId: string; sectionId: string | null; due?: Task['due'] }) {
  return {
    onDragOver: (e: DragEvent) => { if (e.dataTransfer.types.includes(DRAG_MIME)) e.preventDefault(); },
    onDrop: (e: DragEvent) => {
      const id = e.dataTransfer.getData(DRAG_MIME);
      if (!id) return;
      e.preventDefault();
      const t = getState().tasks.find((x) => x.id === id);
      if (!t) return;
      e.stopPropagation();
      // Date-based lists (Today / Upcoming): only reschedule, keep project & section.
      if (!target.projectId) {
        if (target.due) updateTask(id, { due: { date: target.due.date, time: t.due?.time ?? null, recurrence: t.due?.recurrence ?? null } });
        return;
      }
      moveTaskTo(id, target);
    },
  };
}
