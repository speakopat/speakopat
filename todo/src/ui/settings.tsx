import { useRef, useState, type ReactNode } from 'react';
import type { Settings, SoundRef } from '../types';
import { addDays, DAY_NAMES, startOfWeek, today, weekday } from '../lib/dates';
import { requestPermission } from '../lib/notify';
import { BUILTIN_SOUNDS, playSound, readFileAsDataUrl, soundName } from '../lib/sounds';
import { levelFor, LEVELS, streaks } from '../lib/views';
import { exportAll, importAll, importTemplate, toast, updateSettings, useStore } from '../store';
import { useApp } from './ctx';
import { AccountPanel } from './Account';
import { Icon } from './icons';
import { download, Page } from './pages';

// ---------------------------------------------------------------- Productivity
export function ProductivityPage() {
  const s = useStore();
  const st = s.settings;
  const t0 = today();
  const lv = levelFor(s.points);
  const { current, longest } = streaks(s);
  const days = Array.from({ length: 7 }, (_, i) => addDays(t0, i - 6));
  const sow = startOfWeek(t0, st.startOfWeek);
  const weeks = Array.from({ length: 4 }, (_, i) => addDays(sow, -7 * (3 - i)));
  const weekTotal = (w: string) => Array.from({ length: 7 }, (_, i) => s.completions[addDays(w, i)] ?? 0).reduce((a, b) => a + b, 0);
  const maxDay = Math.max(st.dailyGoal, ...days.map((d) => s.completions[d] ?? 0), 1);
  const maxWeek = Math.max(st.weeklyGoal, ...weeks.map(weekTotal), 1);
  const doneToday = s.completions[t0] ?? 0;
  const doneWeek = weekTotal(sow);
  return (
    <Page title="Productivity">
      <div className="prod-grid">
        <div className="card-panel">
          <Ring value={st.dailyGoal ? doneToday / st.dailyGoal : 0} label={`${doneToday}/${st.dailyGoal}`} />
          <div><h3>Daily goal</h3><p className="muted">{doneToday >= st.dailyGoal && st.dailyGoal ? 'Goal reached today 🎉' : `${Math.max(0, st.dailyGoal - doneToday)} to go`}</p>
            <GoalInput label="Tasks per day" value={st.dailyGoal} onChange={(dailyGoal) => updateSettings({ dailyGoal })} /></div>
        </div>
        <div className="card-panel">
          <Ring value={st.weeklyGoal ? doneWeek / st.weeklyGoal : 0} label={`${doneWeek}/${st.weeklyGoal}`} />
          <div><h3>Weekly goal</h3><p className="muted">{doneWeek >= st.weeklyGoal && st.weeklyGoal ? 'Goal reached this week 🏆' : `${Math.max(0, st.weeklyGoal - doneWeek)} to go`}</p>
            <GoalInput label="Tasks per week" value={st.weeklyGoal} onChange={(weeklyGoal) => updateSettings({ weeklyGoal })} /></div>
        </div>
        <div className="card-panel">
          <div className="big-num">{current}</div>
          <div><h3>Current streak</h3><p className="muted">Longest: {longest} day{longest === 1 ? '' : 's'}</p></div>
        </div>
        {st.pointsOn && (
          <div className="card-panel">
            <div className="big-num">{s.points}</div>
            <div className="grow"><h3>Paw Points · {lv.level.name}</h3>
              <div className="progress"><span style={{ width: `${lv.progress * 100}%` }} /></div>
              <p className="muted small">{lv.next ? `${lv.next.min - s.points} points to ${lv.next.name}` : 'Top level reached'}</p></div>
          </div>
        )}
      </div>
      <div className="chart-row">
        <div className="chart">
          <h3>Last 7 days</h3>
          <div className="bars">
            {days.map((d) => {
              const n = s.completions[d] ?? 0;
              return (
                <div key={d} className="bar-col" title={`${n} completed`}>
                  <div className="bar-track">
                    <div className={`bar${n >= st.dailyGoal && st.dailyGoal ? ' hit' : ''}`} style={{ height: `${(n / maxDay) * 100}%` }}><small>{n || ''}</small></div>
                    {st.dailyGoal > 0 && <div className="goal-line" style={{ bottom: `${(st.dailyGoal / maxDay) * 100}%` }} />}
                  </div>
                  <small className={st.daysOff.includes(weekday(d)) ? 'muted' : ''}>{DAY_NAMES[weekday(d)].slice(0, 2)}</small>
                </div>
              );
            })}
          </div>
        </div>
        <div className="chart">
          <h3>Last 4 weeks</h3>
          <div className="bars">
            {weeks.map((w) => {
              const n = weekTotal(w);
              return (
                <div key={w} className="bar-col">
                  <div className="bar-track"><div className={`bar${n >= st.weeklyGoal && st.weeklyGoal ? ' hit' : ''}`} style={{ height: `${(n / maxWeek) * 100}%` }}><small>{n || ''}</small></div>
                    {st.weeklyGoal > 0 && <div className="goal-line" style={{ bottom: `${(st.weeklyGoal / maxWeek) * 100}%` }} />}</div>
                  <small>{w.slice(5).replace('-', '/')}</small>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {st.pointsOn && (
        <details className="history">
          <summary>Paw Points history & levels</summary>
          <div className="levels">{LEVELS.map((l, i) => <span key={l.name} className={`tag${i <= lv.index ? ' on' : ''}`}>{l.name} · {l.min}</span>)}</div>
          {s.pointsLog.slice(0, 50).map((k, i) => <div key={i} className="small"><b className={k.delta > 0 ? 'ok' : 'error'}>{k.delta > 0 ? '+' : ''}{k.delta}</b> {k.reason} <span className="muted">{k.date}</span></div>)}
        </details>
      )}
    </Page>
  );
}

function Ring({ value, label }: { value: number; label: string }) {
  const v = Math.max(0, Math.min(1, value));
  const r = 34, c = 2 * Math.PI * r;
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" className="ring">
      <circle cx="44" cy="44" r={r} className="ring-bg" />
      <circle cx="44" cy="44" r={r} className={`ring-fg${v >= 1 ? ' hit' : ''}`} strokeDasharray={c} strokeDashoffset={c * (1 - v)} transform="rotate(-90 44 44)" />
      <text x="44" y="49" textAnchor="middle">{label}</text>
    </svg>
  );
}
function GoalInput({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  return <label className="goal-input"><span className="small muted">{label}</span><input type="number" min={0} max={999} value={value} onChange={(e) => onChange(Math.max(0, Math.min(999, Number(e.target.value) || 0)))} /></label>;
}

// ---------------------------------------------------------------- Sound picker
export function SoundPicker({ label, hint, value, onChange }: { label: string; hint: string; value: SoundRef; onChange: (s: SoundRef) => void }) {
  const s = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const select = value.kind === 'builtin' ? value.id : value.kind;
  return (
    <div className="sound-row">
      <div className="grow"><b>{label}</b><div className="muted small">{hint}</div></div>
      <select className="input slim" value={select} onChange={(e) => {
        const v = e.target.value;
        if (v === 'none') onChange({ kind: 'none' });
        else if (v === 'custom') fileRef.current?.click();
        else { const ref: SoundRef = { kind: 'builtin', id: v }; onChange(ref); playSound(ref, s.settings.soundVolume); }
      }}>
        <option value="none">No sound</option>
        {BUILTIN_SOUNDS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        <option value="custom">{value.kind === 'custom' ? `🎵 ${value.name}` : 'Choose my own file…'}</option>
      </select>
      <button type="button" className="icon-btn" title="Upload your own sound" onClick={() => fileRef.current?.click()}><Icon name="upload" size={16} /></button>
      <button type="button" className="icon-btn" title={`Preview ${soundName(value)}`} onClick={() => playSound(value, s.settings.soundVolume)}><Icon name="play" size={16} /></button>
      <input ref={fileRef} type="file" accept="audio/*" hidden onChange={async (e) => {
        const f = e.target.files?.[0];
        e.target.value = '';
        if (!f) return;
        if (f.size > 5 * 1024 * 1024) { toast('Please pick a sound under 5 MB'); return; }
        const ref: SoundRef = { kind: 'custom', name: f.name, dataUrl: await readFileAsDataUrl(f) };
        onChange(ref);
        playSound(ref, s.settings.soundVolume);
      }} />
    </div>
  );
}

// ---------------------------------------------------------------- Settings
const TABS = ['Account', 'General', 'Theme', 'Sounds', 'Productivity', 'Notifications', 'Navigation', 'Backup & templates', 'About'] as const;
type Tint = { bg: string; side: string; hover: string; elev: string; line: string };
/** mode: a theme that is always light or always dark (ignores the Appearance setting). */
export const THEMES: { id: string; name: string; accent: string; accentDark?: string; mode?: 'light' | 'dark'; light?: Tint; dark?: Tint }[] = [
  {
    id: 'speakopat', name: 'Speakopat', accent: '#2348d1', accentDark: '#5b78ff',
    light: { bg: '#ffffff', side: '#f4f3fb', hover: '#eae8f7', elev: '#ffffff', line: '#e3e1f0' },
    dark: { bg: '#14122e', side: '#1f1c44', hover: '#2b2759', elev: '#1f1c44', line: '#342f66' },
  },
  {
    id: 'orange-black', name: 'Orange & Black', accent: '#f97316', mode: 'dark',
    dark: { bg: '#000000', side: '#0c0c0c', hover: '#1c1c1c', elev: '#141414', line: '#262626' },
  },
  {
    id: 'orange-white', name: 'Orange & White', accent: '#f97316', mode: 'light',
    light: { bg: '#ffffff', side: '#fafafa', hover: '#fff1e6', elev: '#ffffff', line: '#ececec' },
  },
  {
    id: 'orange', name: 'Orange Cream / Ember', accent: '#f97316',
    light: { bg: '#fff8f1', side: '#ffedd5', hover: '#fed7aa', elev: '#ffffff', line: '#fbd5b0' },
    dark: { bg: '#1c140e', side: '#2a1b10', hover: '#3a2515', elev: '#2a1d13', line: '#4a3020' },
  },
  {
    id: 'orange-charcoal', name: 'Orange & Charcoal', accent: '#fb923c', mode: 'dark',
    dark: { bg: '#1e1e1e', side: '#262626', hover: '#333333', elev: '#2b2b2b', line: '#3a3a3a' },
  },
  {
    id: 'orange-midnight', name: 'Orange & Midnight', accent: '#fb923c', mode: 'dark',
    dark: { bg: '#0b1220', side: '#111a2e', hover: '#1b2640', elev: '#141e33', line: '#24314d' },
  },
  {
    id: 'orange-blaze', name: 'Full Orange', accent: '#c2410c', mode: 'light',
    light: { bg: '#fdba74', side: '#fb923c', hover: '#fdba74', elev: '#fff7ed', line: '#f59e5b' },
  },
  { id: 'indigo', name: 'Indigo', accent: '#4f46e5' }, { id: 'ocean', name: 'Ocean', accent: '#0284c7' }, { id: 'forest', name: 'Forest', accent: '#15803d' },
  { id: 'sunset', name: 'Sunset', accent: '#ea580c' }, { id: 'berry', name: 'Berry', accent: '#be185d' }, { id: 'grape', name: 'Grape', accent: '#7c3aed' },
  { id: 'graphite', name: 'Graphite', accent: '#334155' }, { id: 'mint', name: 'Mint', accent: '#0d9488' },
];

export function SettingsPage() {
  const s = useStore();
  const st = s.settings;
  const app = useApp();
  const [tab, setTab] = useState<(typeof TABS)[number]>('Account');
  const set = (p: Partial<Settings>) => updateSettings(p);
  const backupRef = useRef<HTMLInputElement>(null);
  const tplRef = useRef<HTMLInputElement>(null);
  const homeOptions = [['inbox', 'Inbox'], ['today', 'Today'], ['upcoming', 'Upcoming'], ...s.projects.filter((p) => !p.isInbox && !p.archived).map((p) => [`project:${p.id}`, p.name]), ...s.filters.map((f) => [`filter:${f.id}`, `Filter: ${f.name}`])];
  return (
    <Page title="Settings">
      <div className="settings">
        <nav className="settings-tabs">{TABS.map((t) => <button key={t} type="button" className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</nav>
        <div className="settings-body">
          {tab === 'Account' && <AccountPanel />}
          {tab === 'General' && (
            <>
              <Row label="Home view"><select className="input slim" value={st.homeView} onChange={(e) => set({ homeView: e.target.value })}>{homeOptions.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Row>
              <Row label="Start the week on"><DaySelect value={st.startOfWeek} onChange={(startOfWeek) => set({ startOfWeek })} /></Row>
              <Row label="Interpret “next week” as"><DaySelect value={st.nextWeekDay} onChange={(nextWeekDay) => set({ nextWeekDay })} /></Row>
              <Row label="Interpret “weekend” as"><DaySelect value={st.weekendDay} onChange={(weekendDay) => set({ weekendDay })} /></Row>
              <Toggle label="Smart date recognition" hint="Detect dates like “tomorrow 5pm” while typing a task" value={st.smartDates} onChange={(smartDates) => set({ smartDates })} />
              <Toggle label="Reset sub-tasks" hint="Reset sub-tasks when you complete a recurring task" value={st.resetSubtasks} onChange={(resetSubtasks) => set({ resetSubtasks })} />
              <Row label="Swipe right (touch)"><select className="input slim" value={st.swipeRight} onChange={(e) => set({ swipeRight: e.target.value as Settings['swipeRight'] })}><option value="complete">Complete</option><option value="schedule">Schedule</option><option value="none">Nothing</option></select></Row>
              <Row label="Swipe left (touch)"><select className="input slim" value={st.swipeLeft} onChange={(e) => set({ swipeLeft: e.target.value as Settings['swipeLeft'] })}><option value="schedule">Schedule</option><option value="complete">Complete</option><option value="delete">Delete</option><option value="none">Nothing</option></select></Row>
            </>
          )}
          {tab === 'Theme' && (
            <>
              {THEMES.find((t) => t.id === st.theme)?.mode ? (
                <Row label="Appearance" hint="This theme is always the same. Pick “Orange Cream / Ember” or a plain color theme to follow light/dark mode."><span className="muted">{THEMES.find((t) => t.id === st.theme)!.mode === 'dark' ? 'Dark' : 'Light'}</span></Row>
              ) : (
                <Row label="Appearance">
                  <div className="seg small">{(['light', 'dark', 'auto'] as const).map((m) => <button key={m} type="button" className={st.darkMode === m ? 'on' : ''} onClick={() => set({ darkMode: m })}>{m === 'auto' ? 'Match Speakopat' : m[0].toUpperCase() + m.slice(1)}</button>)}</div>
                </Row>
              )}
              <div className="theme-grid">
                {THEMES.map((t) => {
                  const tint = t.mode === 'dark' ? t.dark : t.light ?? t.dark;
                  return (
                    <button key={t.id} type="button" className={`theme-card${st.theme === t.id ? ' sel' : ''}`} onClick={() => set({ theme: t.id })}>
                      <span className="theme-preview" style={{ background: tint?.bg ?? (t.mode === 'dark' ? '#19191d' : '#ffffff'), borderColor: tint?.line ?? '#ccc' }}>
                        <span style={{ background: tint?.side ?? '#f0f0f3' }} /><i style={{ background: t.accent }} />
                      </span>
                      <span className="grow">{t.name}</span> {st.theme === t.id && <Icon name="check" size={16} />}
                    </button>
                  );
                })}
              </div>
            </>
          )}
          {tab === 'Sounds' && (
            <>
              <Toggle label="Play sounds" value={st.soundsOn} onChange={(soundsOn) => set({ soundsOn })} />
              <Row label="Volume"><input type="range" min={0} max={1} step={0.05} value={st.soundVolume} onChange={(e) => set({ soundVolume: Number(e.target.value) })} /></Row>
              <SoundPicker label="Task completed" hint="Plays every time you complete a task" value={st.completeSound} onChange={(completeSound) => set({ completeSound })} />
              <SoundPicker label={`Daily goal reached (${st.dailyGoal} tasks)`} hint="Plays instead of the normal sound when you hit your daily goal" value={st.dailyGoalSound} onChange={(dailyGoalSound) => set({ dailyGoalSound })} />
              <SoundPicker label={`Weekly goal reached (${st.weeklyGoal} tasks)`} hint="Plays when you hit your weekly goal" value={st.weeklyGoalSound} onChange={(weeklyGoalSound) => set({ weeklyGoalSound })} />
              <Row label="Daily goal (tasks per day)"><input className="input slim num" type="number" min={0} max={999} value={st.dailyGoal} onChange={(e) => set({ dailyGoal: Math.max(0, Number(e.target.value) || 0) })} /></Row>
              <p className="muted small">Tip: use “Choose my own file…” or the upload button to pick any MP3, WAV, OGG or M4A from your device.</p>
            </>
          )}
          {tab === 'Productivity' && (
            <>
              <Toggle label="Paw Points" hint="Earn points and levels for completing tasks" value={st.pointsOn} onChange={(pointsOn) => set({ pointsOn })} />
              <Row label="Daily goal"><input className="input slim num" type="number" min={0} max={999} value={st.dailyGoal} onChange={(e) => set({ dailyGoal: Math.max(0, Number(e.target.value) || 0) })} /></Row>
              <Row label="Weekly goal"><input className="input slim num" type="number" min={0} max={9999} value={st.weeklyGoal} onChange={(e) => set({ weeklyGoal: Math.max(0, Number(e.target.value) || 0) })} /></Row>
              <Row label="Days off" hint="Streaks are paused on your days off">
                <div className="seg small">{DAY_NAMES.map((d, i) => <button key={d} type="button" className={st.daysOff.includes(i) ? 'on' : ''} onClick={() => set({ daysOff: st.daysOff.includes(i) ? st.daysOff.filter((x) => x !== i) : [...st.daysOff, i] })}>{d.slice(0, 2)}</button>)}</div>
              </Row>
              <Toggle label="Vacation mode" hint="Keep your streaks intact while you are away" value={st.vacation} onChange={(vacation) => set({ vacation })} />
              <Toggle label="Goal celebrations" hint="Show confetti when you reach a goal" value={st.celebrations} onChange={(celebrations) => set({ celebrations })} />
            </>
          )}
          {tab === 'Notifications' && (
            <>
              <Toggle label="Reminders" hint="Only you get these, and only while you are signed in on this device" value={st.notificationsOn} onChange={(notificationsOn) => { set({ notificationsOn }); if (notificationsOn) void requestPermission(); }} />
              <Row label="Automatic reminder" hint="Added to new tasks that have a time">
                <select className="input slim" value={st.defaultReminderBefore} onChange={(e) => set({ defaultReminderBefore: Number(e.target.value) })}>
                  <option value={-1}>None</option><option value={0}>At time of task</option><option value={10}>10 min before</option><option value={30}>30 min before</option><option value={60}>1 hour before</option>
                </select>
              </Row>
              <Toggle label="Daily review" hint="A notification summarising what's left today" value={st.dailyReviewOn} onChange={(dailyReviewOn) => { set({ dailyReviewOn }); if (dailyReviewOn) void requestPermission(); }} />
              {st.dailyReviewOn && <Row label="Send at"><input type="time" className="input slim" value={st.dailyReviewTime} onChange={(e) => set({ dailyReviewTime: e.target.value || '20:00' })} /></Row>}
              <button type="button" className="btn" onClick={async () => toast((await requestPermission()) ? 'Notifications are allowed' : 'Notifications are blocked. Allow them for this site in your browser settings')}>Test permission</button>
            </>
          )}
          {tab === 'Navigation' && (
            <>
              <Toggle label="Show task counts" hint="Show the number of open tasks in the sidebar" value={st.showCounts} onChange={(showCounts) => set({ showCounts })} />
              <h4>Keyboard shortcuts</h4>
              <table className="kbd-table"><tbody>
                {[['Q / A', 'Quick add task'], ['/', 'Search'], ['G then I/T/U/F/P', 'Go to Inbox / Today / Upcoming / Filters / Productivity'], ['Ctrl+Z', 'Undo'], ['M', 'Toggle sidebar'], ['Esc', 'Close dialog'], ['Ctrl+Enter', 'Post comment']].map(([k, v]) => <tr key={k}><td><kbd>{k}</kbd></td><td>{v}</td></tr>)}
              </tbody></table>
            </>
          )}
          {tab === 'Backup & templates' && (
            <>
              <Row label="Back up everything" hint="Tasks, projects, labels, filters, settings and attachments"><button type="button" className="btn" onClick={() => download(`speakopat-todo-${today()}.json`, exportAll())}><Icon name="copy" size={16} /> Download backup</button></Row>
              <Row label="Restore from backup" hint="Replaces all current data (can be undone)"><button type="button" className="btn" onClick={() => backupRef.current?.click()}><Icon name="upload" size={16} /> Choose file</button></Row>
              <Row label="Import a project template" hint="A .template.json file exported from any project"><button type="button" className="btn" onClick={() => tplRef.current?.click()}><Icon name="upload" size={16} /> Import template</button></Row>
              <input ref={backupRef} type="file" accept=".json,application/json" hidden onChange={async (e) => {
                const f = e.target.files?.[0]; e.target.value = '';
                if (!f) return;
                try { if (confirm('Replace all current data with this backup?')) { importAll(await f.text()); toast('Backup restored', true); } } catch (err) { toast(String((err as Error).message)); }
              }} />
              <input ref={tplRef} type="file" accept=".json,application/json" hidden onChange={async (e) => {
                const f = e.target.files?.[0]; e.target.value = '';
                if (!f) return;
                try { const p = importTemplate(await f.text()); toast(`Imported “${p.name}”`); app.go(`project:${p.id}`); } catch (err) { toast(String((err as Error).message)); }
              }} />
              <h4>Starter templates</h4>
              <div className="chips">{STARTERS.map((t) => <button key={t.name} type="button" className="chip" onClick={() => { const p = importTemplate(JSON.stringify(t.build())); app.go(`project:${p.id}`); }}><Icon name="plus" size={14} /> {t.name}</button>)}</div>
            </>
          )}
          {tab === 'About' && (
            <>
              <p><b>Speakopat to-do list</b> — every feature is open and free.</p>
              <p className="muted small">Signed in: your list is saved in your Speakopat account and only you can see it. Not signed in: it stays on this device.</p>
            </>
          )}
        </div>
      </div>
    </Page>
  );
}

function Row({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return <div className="set-row"><div className="grow"><div>{label}</div>{hint && <div className="muted small">{hint}</div>}</div>{children}</div>;
}
function Toggle({ label, hint, value, onChange }: { label: string; hint?: string; value: boolean; onChange: (v: boolean) => void }) {
  return <Row label={label} hint={hint}><button type="button" role="switch" aria-checked={value} className={`switch${value ? ' on' : ''}`} onClick={() => onChange(!value)}><span /></button></Row>;
}
function DaySelect({ value, onChange }: { value: number; onChange: (d: number) => void }) {
  return <select className="input slim" value={value} onChange={(e) => onChange(Number(e.target.value))}>{DAY_NAMES.map((d, i) => <option key={d} value={i}>{d}</option>)}</select>;
}

// ---------------------------------------------------------------- starter templates (original content)
const tpl = (name: string, color: string, sections: [string, string[]][]) => () => {
  const pid = 'tp';
  const secs = sections.map(([n], i) => ({ id: `s${i}`, projectId: pid, name: n, order: i }));
  const tasks = sections.flatMap(([, list], i) => list.map((content, j) => ({
    id: `t${i}_${j}`, content, description: '', projectId: pid, sectionId: `s${i}`, parentId: null, order: j, priority: 4, labels: [],
    due: null, deadline: null, duration: null, reminders: [], comments: [], completed: false, completedAt: null, createdAt: Date.now(),
  })));
  return { project: { id: pid, name, color, parentId: null, order: 0, favorite: false, archived: false, comments: [] }, sections: secs, tasks };
};
const STARTERS = [
  { name: 'Weekly planning', build: tpl('Weekly planning', '#0090ff', [['Review', ['Clear inbox', 'Review last week', 'Check calendar']], ['Plan', ['Pick top 3 priorities', 'Schedule focus time']]]) },
  { name: 'Moving house', build: tpl('Moving house', '#f76b15', [['Before', ['Book movers', 'Pack non-essentials', 'Change address']], ['Moving day', ['Final walkthrough', 'Read meters']], ['After', ['Unpack kitchen', 'Register with services']]]) },
  { name: 'Groceries', build: tpl('Groceries', '#30a46c', [['Produce', ['Fruit', 'Vegetables']], ['Pantry', ['Rice', 'Pasta', 'Coffee']], ['Fridge', ['Milk', 'Eggs', 'Cheese']]]) },
  { name: 'Habit tracker', build: tpl('Habit tracker', '#8e4ec6', [['Daily', ['Drink water', 'Read 20 minutes', 'Walk 30 minutes']]]) },
];
