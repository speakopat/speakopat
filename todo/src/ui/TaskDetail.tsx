import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Attachment, Comment, Reminder } from '../types';
import { formatDue, formatDuration, formatLongDate } from '../lib/dates';
import { reminderTime, requestPermission } from '../lib/notify';
import { readFileAsDataUrl } from '../lib/sounds';
import { addComment, deleteComment, deleteTask, duplicateTask, moveTaskTo, uid, updateTask, useStore } from '../store';
import { useApp } from './ctx';
import { Icon } from './icons';
import { DatePicker, dueClass, LabelMenu, PopButton, PRIORITY_COLORS, PriorityMenu, ProjectMenu } from './pickers';
import { QuickAdd } from './QuickAdd';
import { AddTaskRow, Checkbox, TaskTree } from './TaskItem';

export function TaskDetail({ id, onClose }: { id: string; onClose: () => void }) {
  const s = useStore();
  const app = useApp();
  const task = s.tasks.find((t) => t.id === id);
  const [content, setContent] = useState(task?.content ?? '');
  const [desc, setDesc] = useState(task?.description ?? '');
  const [adding, setAdding] = useState(false);
  const [showDone, setShowDone] = useState(false);
  useEffect(() => { setContent(task?.content ?? ''); setDesc(task?.description ?? ''); }, [id]); // eslint-disable-line

  if (!task) return null;
  const proj = s.projects.find((p) => p.id === task.projectId);
  const sec = s.sections.find((x) => x.id === task.sectionId);
  const parent = s.tasks.find((t) => t.id === task.parentId);
  const subs = s.tasks.filter((t) => t.parentId === task.id);
  const openSubs = subs.filter((t) => !t.completed);
  const doneSubs = subs.filter((t) => t.completed);
  const history = s.activity.filter((a) => a.taskId === task.id).slice(0, 20);

  const saveText = () => {
    if (content.trim() && (content !== task.content || desc !== task.description)) updateTask(task.id, { content: content.trim(), description: desc });
  };
  const addReminder = (r: Omit<Reminder, 'id'>) => {
    void requestPermission();
    updateTask(task.id, { reminders: [...task.reminders, { ...r, id: uid() }] });
  };

  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && (saveText(), onClose())}>
      <div className="modal detail" role="dialog" aria-label="Task details">
        <header className="detail-head">
          <span className="crumbs">
            <button type="button" className="link" onClick={() => { onClose(); app.go(task.projectId === 'inbox' ? 'inbox' : `project:${task.projectId}`); }}>
              <span className="dot" style={{ background: proj?.color }} /> {proj?.name}
            </button>
            {sec && <> / {sec.name}</>}
            {parent && <> / <button type="button" className="link" onClick={() => app.openTask(parent.id)}>{parent.content}</button></>}
          </span>
          <span className="grow" />
          <button type="button" className="icon-btn" title="Duplicate" onClick={() => duplicateTask(task.id)}><Icon name="copy" /></button>
          <button type="button" className="icon-btn danger" title="Delete" onClick={() => { deleteTask(task.id); onClose(); }}><Icon name="trash" /></button>
          <button type="button" className="icon-btn" title="Close (Esc)" onClick={() => { saveText(); onClose(); }}><Icon name="close" /></button>
        </header>
        <div className="detail-body">
          <main className="detail-main">
            <div className="detail-title">
              <Checkbox task={task} />
              <div className="grow">
                <textarea className="title-edit" rows={1} value={content} onChange={(e) => setContent(e.target.value)} onBlur={saveText}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); (e.target as HTMLTextAreaElement).blur(); } }} />
                <textarea className="desc-edit" placeholder="Description" value={desc} rows={Math.max(2, desc.split('\n').length)} onChange={(e) => setDesc(e.target.value)} onBlur={saveText} />
              </div>
            </div>

            <section className="subtasks">
              <h4>Sub-tasks {subs.length > 0 && <small className="muted">{doneSubs.length}/{subs.length}</small>}</h4>
              {subs.length > 0 && <div className="progress"><span style={{ width: `${(doneSubs.length / subs.length) * 100}%` }} /></div>}
              <TaskTree tasks={openSubs} allTasks={s.tasks.filter((t) => !t.completed)} draggable />
              {adding
                ? <QuickAdd compact defaults={{ projectId: task.projectId, sectionId: task.sectionId, parentId: task.id }} onCancel={() => setAdding(false)} />
                : <AddTaskRow onClick={() => setAdding(true)} />}
              {doneSubs.length > 0 && (
                <>
                  <button type="button" className="link small" onClick={() => setShowDone(!showDone)}>{showDone ? 'Hide' : 'Show'} {doneSubs.length} completed</button>
                  {showDone && <TaskTree tasks={doneSubs} />}
                </>
              )}
            </section>

            <Comments comments={task.comments} onAdd={(c) => addComment(task.id, null, c)} onDelete={(cid) => deleteComment(task.id, null, cid)} />

            {history.length > 0 && (
              <details className="history">
                <summary>Activity ({history.length})</summary>
                {history.map((a) => <div key={a.id} className="muted small">{new Date(a.at).toLocaleString()} — {a.type}</div>)}
              </details>
            )}
          </main>

          <aside className="detail-side">
            <Field label="Project">
              <PopButton width={260} className="side-btn" label={<><Icon name={task.projectId === 'inbox' ? 'inbox' : 'hash'} size={15} /> {proj?.name}{sec ? ` / ${sec.name}` : ''}</>}>
                {(close) => <ProjectMenu projectId={task.projectId} sectionId={task.sectionId} onChange={(p, x) => { moveTaskTo(task.id, { projectId: p, sectionId: x, parentId: p === task.projectId ? task.parentId : null }); close(); }} />}
              </PopButton>
            </Field>
            <Field label="Date">
              <PopButton width={300} className={`side-btn ${dueClass(task.due)}`} label={<><Icon name={task.due?.recurrence ? 'repeat' : 'calendar'} size={15} /> {task.due ? formatDue(task.due.date, task.due.time) : 'No date'}</>}>
                {(close) => <DatePicker value={task.due} onChange={(d) => { updateTask(task.id, { due: d }); if (!d || !d.time) close(); }} />}
              </PopButton>
              {task.due?.recurrence && <div className="muted small"><Icon name="repeat" size={12} /> {task.due.recurrence}</div>}
            </Field>
            <Field label="Deadline">
              <PopButton width={300} className="side-btn" label={<><Icon name="deadline" size={15} /> {task.deadline ? formatLongDate(task.deadline) : 'No deadline'}</>}>
                {(close) => <DatePicker allowRecurring={false} value={task.deadline ? { date: task.deadline, time: null, recurrence: null } : null} onChange={(d) => { updateTask(task.id, { deadline: d?.date ?? null }); close(); }} />}
              </PopButton>
            </Field>
            <Field label="Duration">
              <select className="side-btn" value={task.duration ?? ''} onChange={(e) => updateTask(task.id, { duration: e.target.value ? Number(e.target.value) : null })}>
                <option value="">No duration</option>
                {[5, 10, 15, 20, 25, 30, 45, 60, 75, 90, 120, 150, 180, 240, 300, 360, 480].map((m) => <option key={m} value={m}>{formatDuration(m)}</option>)}
              </select>
            </Field>
            <Field label="Priority">
              <PopButton width={200} className="side-btn" label={<><span style={{ color: PRIORITY_COLORS[task.priority] }}><Icon name="flag" size={15} fill={task.priority < 4} /></span> P{task.priority}</>}>
                {(close) => <PriorityMenu value={task.priority} onChange={(p) => { updateTask(task.id, { priority: p }); close(); }} />}
              </PopButton>
            </Field>
            <Field label="Labels">
              <PopButton width={240} className="side-btn" label={task.labels.length ? task.labels.map((l) => <span key={l} className="tag">{l}</span>) : <><Icon name="label" size={15} /> Add labels</>}>
                {() => <LabelMenu value={task.labels} onChange={(labels) => updateTask(task.id, { labels })} />}
              </PopButton>
            </Field>
            <Field label="Reminders">
              {task.reminders.map((r) => {
                const at = reminderTime(task, r);
                return (
                  <div key={r.id} className="reminder">
                    <Icon name="bell" size={14} />
                    <span className="grow">{r.before !== undefined ? (r.before === 0 ? 'At time of task' : `${formatDuration(r.before)} before`) : ''}{at ? <small className="muted"> · {new Date(at).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</small> : <small className="muted"> · needs a date</small>}</span>
                    <button type="button" className="icon-btn" onClick={() => updateTask(task.id, { reminders: task.reminders.filter((x) => x.id !== r.id) })}><Icon name="close" size={14} /></button>
                  </div>
                );
              })}
              <PopButton width={240} className="side-btn" label={<><Icon name="plus" size={15} /> Add reminder</>}>
                {(close) => <ReminderMenu hasDue={!!task.due} onAdd={(r) => { addReminder(r); close(); }} />}
              </PopButton>
            </Field>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <div className="field"><div className="field-label">{label}</div>{children}</div>;
}

function ReminderMenu({ hasDue, onAdd }: { hasDue: boolean; onAdd: (r: Omit<Reminder, 'id'>) => void }) {
  const [dt, setDt] = useState('');
  return (
    <div className="menu">
      {hasDue && [0, 5, 10, 15, 30, 60, 120, 1440].map((m) => (
        <button key={m} type="button" className="menu-item" onClick={() => onAdd({ before: m })}>{m === 0 ? 'At time of task' : `${formatDuration(m)} before`}</button>
      ))}
      <div className="pad">
        <div className="muted small">Specific date & time</div>
        <input type="datetime-local" className="input" value={dt} onChange={(e) => setDt(e.target.value)} />
        <button type="button" className="btn primary full" disabled={!dt} onClick={() => onAdd({ at: new Date(dt).getTime() })}>Add</button>
      </div>
    </div>
  );
}

export function Comments({ comments, onAdd, onDelete }: { comments: Comment[]; onAdd: (c: { text: string; attachment?: Attachment }) => void; onDelete: (id: string) => void }) {
  const [text, setText] = useState('');
  const [file, setFile] = useState<Attachment | undefined>();
  const [recording, setRecording] = useState<MediaRecorder | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const record = async () => {
    if (recording) { recording.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: rec.mimeType });
        const dataUrl = await readFileAsDataUrl(new File([blob], 'recording'));
        setFile({ name: `Voice note ${new Date().toLocaleTimeString()}`, type: rec.mimeType, dataUrl });
        setRecording(null);
      };
      rec.start();
      setRecording(rec);
    } catch {
      alert('Microphone not available');
    }
  };
  const submit = () => {
    if (!text.trim() && !file) return;
    onAdd({ text: text.trim(), attachment: file });
    setText(''); setFile(undefined);
  };
  return (
    <section className="comments">
      <h4>Comments {comments.length > 0 && <small className="muted">{comments.length}</small>}</h4>
      {comments.map((c) => (
        <div key={c.id} className="comment">
          <div className="comment-head"><small className="muted">{new Date(c.createdAt).toLocaleString()}</small>
            <button type="button" className="icon-btn" onClick={() => onDelete(c.id)}><Icon name="trash" size={14} /></button></div>
          {c.text && <div className="comment-text">{c.text}</div>}
          {c.attachment && <AttachmentView a={c.attachment} />}
        </div>
      ))}
      <div className="comment-box">
        <textarea placeholder="Comment" rows={2} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submit(); }} />
        {file && <div className="attach-pending"><Icon name="attach" size={14} /> {file.name} <button type="button" className="icon-btn" onClick={() => setFile(undefined)}><Icon name="close" size={12} /></button></div>}
        <div className="row">
          <input ref={fileRef} type="file" hidden onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            if (f.size > 25 * 1024 * 1024) { alert('Files up to 25 MB'); return; }
            setFile({ name: f.name, type: f.type, dataUrl: await readFileAsDataUrl(f) });
            e.target.value = '';
          }} />
          <button type="button" className="icon-btn" title="Attach file or photo" onClick={() => fileRef.current?.click()}><Icon name="attach" /></button>
          <button type="button" className={`icon-btn${recording ? ' recording' : ''}`} title={recording ? 'Stop recording' : 'Record audio'} onClick={record}><Icon name="mic" /></button>
          <span className="grow" />
          <button type="button" className="btn primary" disabled={!text.trim() && !file} onClick={submit}>Comment</button>
        </div>
      </div>
    </section>
  );
}

function AttachmentView({ a }: { a: Attachment }) {
  if (a.type.startsWith('image/')) return <a href={a.dataUrl} download={a.name}><img className="attach-img" src={a.dataUrl} alt={a.name} /></a>;
  if (a.type.startsWith('audio/')) return <audio controls src={a.dataUrl} />;
  if (a.type.startsWith('video/')) return <video controls src={a.dataUrl} className="attach-img" />;
  return <a className="attach-file" href={a.dataUrl} download={a.name}><Icon name="attach" size={14} /> {a.name}</a>;
}
