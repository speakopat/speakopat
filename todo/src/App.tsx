import { useCallback, useEffect, useState, type ReactNode } from 'react';
import type { Project } from './types';
import { today } from './lib/dates';
import { compileFilter } from './lib/filter';
import { link } from './lib/link';
import { sharePlan } from './lib/notify';
import { levelFor } from './lib/views';
import { getState, isReady, onUi, subscribe, undo, updateProject, useStore, type UiEvent } from './store';
import { Ctx, type QuickAddDefaults } from './ui/ctx';
import { SyncBadge } from './ui/Account';
import { Icon } from './ui/icons';
import { ActivityPage, CompletedPage, FilterPage, FiltersLabelsPage, LabelPage, ProjectForm, ProjectPage, SearchPage, TodayPage, UpcomingPage } from './ui/pages';
import { QuickAdd } from './ui/QuickAdd';
import { ProductivityPage, SettingsPage, THEMES } from './ui/settings';
import { TaskDetail } from './ui/TaskDetail';

const readHash = () => decodeURIComponent(location.hash.replace(/^#\/?/, ''));

export function App() {
  const s = useStore();
  const [route, setRoute] = useState(() => readHash() || getState().settings.homeView);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [qa, setQa] = useState<QuickAddDefaults | null>(null);
  const [projForm, setProjForm] = useState<{ parentId?: string | null } | null>(null);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 760px)').matches);
  const [sidebar, setSidebar] = useState(() => !window.matchMedia('(max-width: 760px)').matches);
  const [toasts, setToasts] = useState<{ id: number; text: string; undo?: boolean }[]>([]);
  const [party, setParty] = useState<Extract<UiEvent, { type: 'celebrate' }> | null>(null);

  // first load: honour home view once the store is ready
  useEffect(() => { if (isReady() && !readHash()) setRoute(s.settings.homeView); }, [isReady()]); // eslint-disable-line

  const go = useCallback((r: string) => {
    setRoute(r);
    history.pushState(null, '', `#/${encodeURIComponent(r)}`);
    if (window.matchMedia('(max-width: 760px)').matches) setSidebar(false);
  }, []);
  useEffect(() => {
    const onPop = () => setRoute(readHash() || getState().settings.homeView);
    window.addEventListener('popstate', onPop);
    const mq = window.matchMedia('(max-width: 760px)');
    const onMq = () => { setIsMobile(mq.matches); setSidebar(!mq.matches); };
    mq.addEventListener('change', onMq);
    return () => { window.removeEventListener('popstate', onPop); mq.removeEventListener('change', onMq); };
  }, []);

  // reminders
  useEffect(() => sharePlan(getState, subscribe), []);

  // toasts & celebrations
  useEffect(() => onUi((e) => {
    if (e.type === 'toast') {
      const id = Date.now() + Math.random();
      setToasts((t) => [...t.slice(-2), { id, text: e.text, undo: e.undo }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
    } else if (getState().settings.celebrations) {
      setParty(e);
      setTimeout(() => setParty(null), 4200);
    }
  }), []);

  // theme
  useEffect(() => {
    const root = document.documentElement;
    const theme = THEMES.find((t) => t.id === s.settings.theme) ?? THEMES[0];
    const apply = () => {
      const dark = theme.mode ? theme.mode === 'dark' : s.settings.darkMode === 'dark' || (s.settings.darkMode === 'auto' && link.dark());
      root.style.setProperty('--accent', dark ? theme.accentDark ?? theme.accent : theme.accent);
      root.dataset.theme = dark ? 'dark' : 'light';
      // Tinted themes recolor the backgrounds too, not just the accent.
      const tint = dark ? theme.dark : theme.light;
      const vars: [string, keyof NonNullable<typeof tint>][] = [['--bg', 'bg'], ['--bg-side', 'side'], ['--bg-hover', 'hover'], ['--bg-elev', 'elev'], ['--line', 'line']];
      for (const [v, k] of vars) {
        if (tint) root.style.setProperty(v, tint[k]);
        else root.style.removeProperty(v);
      }
    };
    apply();
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', apply);
    window.addEventListener('speakopat-theme', apply);
    return () => { mq.removeEventListener('change', apply); window.removeEventListener('speakopat-theme', apply); };
  }, [s.settings.theme, s.settings.darkMode]);

  // keyboard shortcuts
  useEffect(() => {
    let g = false;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const typing = el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); undo(); return; }
      if (e.key === 'Escape') { setTaskId(null); setQa(null); return; }
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (g) {
        g = false;
        const map: Record<string, string> = { i: 'inbox', t: 'today', u: 'upcoming', f: 'filters', p: 'productivity', s: 'settings', c: 'completed', a: 'activity' };
        if (map[k]) { e.preventDefault(); go(map[k]); }
        return;
      }
      if (k === 'q' || k === 'a') { e.preventDefault(); setQa(defaultsFor(route)); }
      else if (k === '/') { e.preventDefault(); go('search'); }
      else if (k === 'm') setSidebar((x) => !x);
      else if (k === 'g') g = true;
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, route]);

  const ctx = { route, go, openTask: setTaskId, quickAdd: (d?: QuickAddDefaults) => setQa(d ?? defaultsFor(route)), isMobile };

  return (
    <Ctx.Provider value={ctx}>
      <div className={`app${sidebar ? ' with-sidebar' : ''}`}>
        {sidebar && isMobile && <div className="scrim" onClick={() => setSidebar(false)} />}
        {sidebar && <Sidebar route={route} go={go} onAddProject={(parentId) => setProjForm({ parentId })} onQuickAdd={() => setQa(defaultsFor(route))} />}
        <main className="main">
          <div className="topbar">
            <button type="button" className="icon-btn" title="Toggle sidebar (M)" onClick={() => setSidebar(!sidebar)}><Icon name="menu" /></button>
            <span className="grow" />
            <button type="button" className="icon-btn" title="Undo (Ctrl+Z)" onClick={undo}><Icon name="undo" /></button>
            <button type="button" className="icon-btn" title="Productivity" onClick={() => go('productivity')}><Icon name="trophy" /> <small>{s.completions[today()] ?? 0}/{s.settings.dailyGoal}</small></button>
          </div>
          <div className="content"><Route route={route} /></div>
        </main>
        {isMobile && (
          <nav className="bottom-bar">
            {[['inbox', 'inbox', 'Inbox'], ['today', 'today', 'Today'], ['upcoming', 'upcoming', 'Upcoming'], ['search', 'search', 'Search']].map(([r, i, l]) => (
              <button key={r} type="button" className={route === r ? 'on' : ''} onClick={() => go(r)}><Icon name={i} /><small>{l}</small></button>
            ))}
            <button type="button" onClick={() => setSidebar(true)}><Icon name="menu" /><small>Browse</small></button>
          </nav>
        )}
        <button type="button" className="fab" title="Add task (Q)" onClick={() => setQa(defaultsFor(route))}><Icon name="plus" size={26} /></button>
      </div>

      {qa && (
        <div className="modal-back top" onMouseDown={(e) => e.target === e.currentTarget && setQa(null)}>
          <div className="modal qa-modal"><QuickAdd defaults={qa} onCancel={() => setQa(null)} onDone={() => setQa(null)} /></div>
        </div>
      )}
      {taskId && <TaskDetail id={taskId} onClose={() => setTaskId(null)} />}
      {projForm && <ProjectForm parentId={projForm.parentId} onClose={() => setProjForm(null)} />}

      <div className="toasts">
        {toasts.map((t) => (
          <div key={t.id} className="toast">{t.text}{t.undo && <button type="button" className="link" onClick={() => { undo(); setToasts((x) => x.filter((y) => y.id !== t.id)); }}>Undo</button>}</div>
        ))}
      </div>
      {party && <Celebration kind={party.kind} count={party.count} />}
    </Ctx.Provider>
  );
}

function defaultsFor(route: string): QuickAddDefaults {
  const [kind, id] = route.split(':');
  const s = getState();
  if (kind === 'project') return { projectId: id };
  if (kind === 'today') return { due: { date: today(), time: null, recurrence: null } };
  if (kind === 'label') { const l = s.labels.find((x) => x.id === id); return l ? { labels: [l.name] } : {}; }
  return {};
}

function Route({ route }: { route: string }) {
  const [kind, id] = route.split(':');
  switch (kind) {
    case 'inbox': return <ProjectPage id="inbox" />;
    case 'today': return <TodayPage />;
    case 'upcoming': return <UpcomingPage />;
    case 'project': return <ProjectPage key={id} id={id} />;
    case 'label': return <LabelPage key={id} id={id} />;
    case 'filter': return <FilterPage key={id} id={id} />;
    case 'filters': return <FiltersLabelsPage />;
    case 'search': return <SearchPage />;
    case 'completed': return <CompletedPage />;
    case 'activity': return <ActivityPage key={id} projectId={id} />;
    case 'productivity': return <ProductivityPage />;
    case 'settings': return <SettingsPage />;
    default: return <TodayPage />;
  }
}

function Sidebar({ route, go, onAddProject, onQuickAdd }: { route: string; go: (r: string) => void; onAddProject: (parentId?: string | null) => void; onQuickAdd: () => void }) {
  const s = useStore();
  const t0 = today();
  const open = s.tasks.filter((t) => !t.completed);
  const counts = {
    inbox: open.filter((t) => t.projectId === 'inbox' && !t.parentId).length,
    today: open.filter((t) => t.due && t.due.date <= t0).length,
    upcoming: open.filter((t) => t.due && t.due.date > t0).length,
  };
  const [showArchived, setShowArchived] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(true);
  const lv = levelFor(s.points);
  const favorites: { route: string; name: string; color: string; icon: string; count?: number }[] = [
    ...s.projects.filter((p) => p.favorite && !p.archived).map((p) => ({ route: `project:${p.id}`, name: p.name, color: p.color, icon: 'hash', count: open.filter((t) => t.projectId === p.id).length })),
    ...s.labels.filter((l) => l.favorite).map((l) => ({ route: `label:${l.id}`, name: l.name, color: l.color, icon: 'label', count: open.filter((t) => t.labels.includes(l.name)).length })),
    ...s.filters.filter((f) => f.favorite).map((f) => {
      let count = 0;
      try { const ps = compileFilter(f.query, s); count = open.filter((t) => ps.some((p) => p.pred(t))).length; } catch { /* bad query */ }
      return { route: `filter:${f.id}`, name: f.name, color: f.color, icon: 'filter', count };
    }),
  ];
  const Item = ({ r, icon, label, count, color }: { r: string; icon: ReactNode; label: string; count?: number; color?: string }) => (
    <button type="button" className={`nav-item${route === r ? ' on' : ''}`} onClick={() => go(r)}>
      <span className="nav-icon" style={{ color }}>{icon}</span><span className="grow ellipsis">{label}</span>
      {s.settings.showCounts && !!count && <small className="muted">{count}</small>}
    </button>
  );
  const tree = (parent: string | null, depth: number, archived: boolean): ReactNode =>
    s.projects.filter((p) => !p.isInbox && p.parentId === parent && p.archived === archived).sort((a, b) => a.order - b.order).map((p) => <ProjectRow key={p.id} p={p} depth={depth} archived={archived} />);
  const ProjectRow = ({ p, depth, archived }: { p: Project; depth: number; archived: boolean }) => {
    const kids = s.projects.some((x) => x.parentId === p.id && x.archived === archived);
    return (
      <>
        <div className={`nav-item${route === `project:${p.id}` ? ' on' : ''}`} style={{ paddingLeft: 10 + depth * 16 }} onClick={() => go(`project:${p.id}`)}
          draggable onDragStart={(e) => e.dataTransfer.setData('application/x-speakopat-project', p.id)}
          onDragOver={(e) => e.dataTransfer.types.includes('application/x-speakopat-project') && e.preventDefault()}
          onDrop={(e) => {
            const id = e.dataTransfer.getData('application/x-speakopat-project');
            if (!id || id === p.id) return;
            const target = s.projects.find((x) => x.id === id);
            if (!target) return;
            // drop onto a project → place it right before, at the same level
            const siblings = s.projects.filter((x) => x.parentId === p.parentId && x.id !== id && !x.isInbox).sort((a, b) => a.order - b.order);
            const idx = siblings.findIndex((x) => x.id === p.id);
            siblings.splice(idx, 0, target);
            siblings.forEach((x, i) => updateProject(x.id, { order: i, ...(x.id === id ? { parentId: p.parentId } : {}) }));
          }}>
          {kids ? <button type="button" className={`collapse${p.collapsed ? '' : ' open'}`} onClick={(e) => { e.stopPropagation(); updateProject(p.id, { collapsed: !p.collapsed }); }}><Icon name="chevron" size={12} /></button> : <span className="collapse-space small" />}
          <span className="nav-icon" style={{ color: p.color }}><Icon name="hash" size={16} /></span>
          <span className="grow ellipsis">{p.name}</span>
          {s.settings.showCounts && <small className="muted">{open.filter((t) => t.projectId === p.id).length || ''}</small>}
          <button type="button" className="icon-btn tiny hover-only" title="Add sub-project" onClick={(e) => { e.stopPropagation(); onAddProject(p.id); }}><Icon name="plus" size={14} /></button>
        </div>
        {!p.collapsed && tree(p.id, depth + 1, archived)}
      </>
    );
  };
  return (
    <aside className="sidebar">
      <div className="side-top">
        <button type="button" className="brand" onClick={() => go('productivity')} title="Productivity">
          <img src="../icon-192.png" alt="" width={26} height={26} /> <b>To-do</b>
          {s.settings.pointsOn && <small className="muted">{lv.level.name} · {s.points}</small>}
        </button>
        <span className="grow" />
        <SyncBadge />
        <button type="button" className="icon-btn" title="Settings & account" onClick={() => go('settings')}><Icon name="settings" /></button>
      </div>
      <button type="button" className="add-btn" onClick={onQuickAdd}><span className="plus"><Icon name="plus" size={16} /></span> Add task</button>
      <Item r="search" icon={<Icon name="search" />} label="Search" />
      <Item r="inbox" icon={<Icon name="inbox" />} label="Inbox" count={counts.inbox} color="var(--c-inbox)" />
      <Item r="today" icon={<Icon name="today" />} label="Today" count={counts.today} color="var(--c-today)" />
      <Item r="upcoming" icon={<Icon name="upcoming" />} label="Upcoming" count={counts.upcoming} color="var(--c-upcoming)" />
      <Item r="filters" icon={<Icon name="filter" />} label="Filters & Labels" color="var(--c-filters)" />
      <Item r="completed" icon={<Icon name="done" />} label="Completed" color="var(--c-done)" />
      {favorites.length > 0 && (
        <>
          <div className="side-head">Favorites</div>
          {favorites.map((f) => <Item key={f.route} r={f.route} icon={<Icon name={f.icon} size={16} />} label={f.name} count={f.count} color={f.color} />)}
        </>
      )}
      <div className="side-head">
        <button type="button" className="link plain" onClick={() => setProjectsOpen(!projectsOpen)}>My Projects</button>
        <span className="grow" />
        <button type="button" className="icon-btn tiny" title="Add project" onClick={() => onAddProject(null)}><Icon name="plus" size={16} /></button>
      </div>
      {projectsOpen && tree(null, 0, false)}
      {s.projects.some((p) => p.archived) && (
        <>
          <button type="button" className="side-head link plain" onClick={() => setShowArchived(!showArchived)}>{showArchived ? 'Hide' : 'Show'} archived</button>
          {showArchived && tree(null, 0, true)}
        </>
      )}
      <div className="side-foot">
        <Item r="productivity" icon={<Icon name="trophy" />} label="Productivity" />
        <Item r="activity" icon={<Icon name="activity" />} label="Activity" />
      </div>
    </aside>
  );
}

function Celebration({ kind, count }: { kind: 'daily' | 'weekly'; count: number }) {
  const pieces = Array.from({ length: 70 }, (_, i) => i);
  return (
    <div className="celebrate" aria-live="polite">
      {pieces.map((i) => (
        <span key={i} className="confetti" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 10) * 0.08}s`, background: `hsl(${(i * 47) % 360} 85% 60%)`, transform: `rotate(${i * 29}deg)` }} />
      ))}
      <div className="celebrate-card">
        <div className="big">{kind === 'daily' ? '🎉' : '🏆'}</div>
        <h2>{kind === 'daily' ? 'Daily goal reached!' : 'Weekly goal reached!'}</h2>
        <p>{count} tasks completed {kind === 'daily' ? 'today' : 'this week'}. Nice work.</p>
      </div>
    </div>
  );
}
