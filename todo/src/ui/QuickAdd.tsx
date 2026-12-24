import { useMemo, useState } from 'react';
import type { Due, Task } from '../types';
import { formatDue, formatDuration, formatLongDate } from '../lib/dates';
import { parseQuickAdd } from '../lib/parse';
import { addTask, useStore } from '../store';
import type { QuickAddDefaults } from './ctx';
import { Icon } from './icons';
import { DatePicker, dueClass, LabelMenu, PopButton, PRIORITY_COLORS, PriorityMenu, ProjectMenu } from './pickers';

export function QuickAdd({ defaults = {}, onDone, onCancel, autoFocus = true, compact = false }: { defaults?: QuickAddDefaults; onDone?: (t: Task) => void; onCancel: () => void; autoFocus?: boolean; compact?: boolean }) {
  const s = useStore();
  const [text, setText] = useState('');
  const [description, setDescription] = useState('');
  const [due, setDue] = useState<Due | null | undefined>(defaults.due === undefined ? undefined : defaults.due);
  const [priority, setPriority] = useState<Task['priority'] | null>(defaults.priority ?? null);
  const [labels, setLabels] = useState<string[]>(defaults.labels ?? []);
  const [deadline, setDeadline] = useState<string | null>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [projectId, setProjectId] = useState(defaults.projectId ?? 'inbox');
  const [sectionId, setSectionId] = useState<string | null>(defaults.sectionId ?? null);

  const parsed = useMemo(() => parseQuickAdd(text, s.settings, s.settings.smartDates), [text, s.settings]);
  const parsedProject = parsed.project ? s.projects.find((p) => p.name.toLowerCase() === parsed.project!.toLowerCase() && !p.archived) : undefined;
  const effProject = parsedProject?.id ?? projectId;
  const parsedSection = parsed.section ? s.sections.find((x) => x.projectId === effProject && x.name.toLowerCase() === parsed.section!.toLowerCase()) : undefined;
  const effSection = parsedSection ? parsedSection.id : parsedProject ? null : sectionId;
  const effDue = parsed.due ?? (due === undefined ? null : due);
  const effPriority = (parsed.priority ?? priority ?? 4) as Task['priority'];
  const effLabels = [...new Set([...labels, ...parsed.labels])];
  const effDeadline = parsed.deadline ?? deadline;
  const effDuration = parsed.duration ?? duration;
  const proj = s.projects.find((p) => p.id === effProject);
  const sec = s.sections.find((x) => x.id === effSection);

  const submit = () => {
    if (!parsed.content.trim()) return;
    const t = addTask({
      content: parsed.content.trim(), description, projectId: effProject, sectionId: effSection, parentId: defaults.parentId ?? null,
      due: effDue, priority: effPriority, labels: effLabels, deadline: effDeadline, duration: effDuration,
    });
    setText(''); setDescription(''); setLabels(defaults.labels ?? []); setDeadline(null); setDuration(null); setPriority(defaults.priority ?? null);
    setDue(defaults.due === undefined ? undefined : defaults.due);
    onDone?.(t);
  };

  return (
    <form className={`quickadd${compact ? ' compact' : ''}`} onSubmit={(e) => { e.preventDefault(); submit(); }}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); onCancel(); } }}>
      <input autoFocus={autoFocus} className="qa-title" placeholder="Task name — try “Call Ana tomorrow 4pm p1 @calls”" value={text} onChange={(e) => setText(e.target.value)} />
      {parsed.spans.length > 0 && (
        <div className="qa-spans">{parsed.spans.map((x, i) => <span key={i} className="qa-span">{x}</span>)}</div>
      )}
      <textarea className="qa-desc" placeholder="Description" rows={1} value={description} onChange={(e) => setDescription(e.target.value)} />
      <div className="chips">
        <PopButton width={300} className={`chip ${dueClass(effDue)}`} label={<><Icon name={effDue?.recurrence ? 'repeat' : 'calendar'} size={15} /> {effDue ? formatDue(effDue.date, effDue.time) : 'Date'}</>}>
          {(close) => <DatePicker value={effDue} onChange={(d) => { setDue(d); if (!d || !d.time) close(); }} />}
        </PopButton>
        <PopButton width={300} className="chip" label={<><Icon name="deadline" size={15} /> {effDeadline ? formatLongDate(effDeadline) : 'Deadline'}</>}>
          {(close) => <DatePicker allowRecurring={false} value={effDeadline ? { date: effDeadline, time: null, recurrence: null } : null} onChange={(d) => { setDeadline(d?.date ?? null); close(); }} />}
        </PopButton>
        <PopButton width={200} className="chip" label={<><span style={{ color: PRIORITY_COLORS[effPriority] }}><Icon name="flag" size={15} fill={effPriority < 4} /></span> {effPriority < 4 ? `P${effPriority}` : 'Priority'}</>}>
          {(close) => <PriorityMenu value={effPriority} onChange={(p) => { setPriority(p); close(); }} />}
        </PopButton>
        <PopButton width={240} className="chip" label={<><Icon name="label" size={15} /> {effLabels.length ? effLabels.join(', ') : 'Labels'}</>}>
          {() => <LabelMenu value={labels} onChange={setLabels} />}
        </PopButton>
        <PopButton width={200} className="chip" label={<><Icon name="hourglass" size={15} /> {effDuration ? formatDuration(effDuration) : 'Duration'}</>}>
          {(close) => (
            <div className="menu">
              {[15, 30, 45, 60, 90, 120, 180, 240].map((m) => <button key={m} type="button" className="menu-item" onClick={() => { setDuration(m); close(); }}>{formatDuration(m)}</button>)}
              <button type="button" className="menu-item" onClick={() => { setDuration(null); close(); }}>No duration</button>
            </div>
          )}
        </PopButton>
      </div>
      <div className="qa-foot">
        <PopButton width={260} className="chip ghost" label={<><Icon name={effProject === 'inbox' ? 'inbox' : 'hash'} size={15} /> {proj?.name}{sec ? ` / ${sec.name}` : ''} <Icon name="down" size={14} /></>}>
          {(close) => <ProjectMenu projectId={effProject} sectionId={effSection} onChange={(p, x) => { setProjectId(p); setSectionId(x); close(); }} />}
        </PopButton>
        <span className="grow" />
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn primary" disabled={!parsed.content.trim()}>Add task</button>
      </div>
    </form>
  );
}
