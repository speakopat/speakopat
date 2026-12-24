// Change tracking + conflict-free-ish merge used by cloud sync.
//
// Every task / project / section / label / filter gets a "stamp" (last change time) when its
// object changes, and a "tomb" (deletion time) when it disappears. Two copies of the data are
// merged item by item: the newest change wins, and a deletion wins over older edits.
// Counters (completions, points) keep what each device added and are summed, so nothing done on
// either device is lost and an un-ticked task is really taken back.
import type { Activity, Comment, DataState, SoundRef } from '../types';

export const COLLECTIONS = ['tasks', 'projects', 'sections', 'labels', 'filters'] as const;
type Coll = (typeof COLLECTIONS)[number];
type Item = { id: string };

/** Record what changed between two local states. Returns new stamp/tomb maps. */
export function stampDiff(prev: DataState, next: DataState, now = Date.now()): Pick<DataState, 'stamps' | 'tombs' | 'counts'> {
  const stamps = { ...(next.stamps ?? {}) };
  const tombs = { ...(next.tombs ?? {}) };
  for (const c of COLLECTIONS) {
    const before = new Map((prev[c] as Item[]).map((x) => [x.id, x]));
    const after = new Set<string>();
    for (const item of next[c] as Item[]) {
      after.add(item.id);
      if (before.get(item.id) !== item) stamps[`${c}:${item.id}`] = now;
    }
    for (const id of before.keys()) if (!after.has(id)) tombs[`${c}:${id}`] = now;
  }
  if (prev.settings !== next.settings) stamps.settings = now;
  if (prev.viewOptions !== next.viewOptions) stamps.viewOptions = now;
  let counts = next.counts ?? {};
  const add = (key: string, n: number) => {
    if (!n) return;
    const dev = next.device ?? 'device', mine = counts[dev] ?? {};
    counts = { ...counts, [dev]: { ...mine, [key]: { n: (mine[key]?.n ?? 0) + n, t: now } } };
  };
  if (prev.completions !== next.completions)
    for (const d of new Set([...Object.keys(prev.completions), ...Object.keys(next.completions)])) add(d, (next.completions[d] ?? 0) - (prev.completions[d] ?? 0));
  add('points', next.points - prev.points);
  return { stamps, tombs, counts };
}

/** Keep locally stored attachment / sound bytes when the cloud copy only has a placeholder. */
function keepLocalBytes(remote: Comment[], local: Comment[] | undefined): Comment[] {
  if (!local) return remote;
  const byId = new Map(local.map((c) => [c.id, c]));
  return remote.map((c) => {
    const l = byId.get(c.id);
    if (c.attachment && !c.attachment.dataUrl && l?.attachment?.dataUrl) return { ...c, attachment: l.attachment };
    return c;
  });
}
function keepLocalSound(remote: SoundRef, local: SoundRef): SoundRef {
  if (remote.kind === 'custom' && !remote.dataUrl && local.kind === 'custom' && local.name === remote.name) return local;
  return remote;
}

export function merge(local: DataState, remote: DataState): DataState {
  const ls = local.stamps ?? {}, rs = remote.stamps ?? {};
  const lt = local.tombs ?? {}, rt = remote.tombs ?? {};
  const out: DataState = { ...local };
  const stamps: Record<string, number> = { ...rs, ...ls };
  const tombs: Record<string, number> = { ...rt, ...lt };
  for (const k of Object.keys(rs)) stamps[k] = Math.max(ls[k] ?? 0, rs[k]);
  for (const k of Object.keys(rt)) tombs[k] = Math.max(lt[k] ?? 0, rt[k]);

  for (const c of COLLECTIONS) {
    const L = new Map((local[c] as Item[]).map((x) => [x.id, x]));
    const R = new Map((remote[c] as Item[]).map((x) => [x.id, x]));
    const ids = [...L.keys(), ...[...R.keys()].filter((id) => !L.has(id))];
    const merged: Item[] = [];
    for (const id of ids) {
      const key = `${c}:${id}`;
      if ((tombs[key] ?? 0) > (stamps[key] ?? 0)) continue; // deleted after its last edit
      const l = L.get(id), r = R.get(id);
      let pick = (rs[key] ?? 0) > (ls[key] ?? 0) ? r ?? l : l ?? r;
      if (!pick) continue;
      if (pick === r && l && 'comments' in pick) pick = { ...pick, comments: keepLocalBytes((pick as unknown as { comments: Comment[] }).comments, (l as unknown as { comments: Comment[] }).comments) } as Item;
      merged.push(pick);
    }
    (out as unknown as Record<Coll, Item[]>)[c] = merged;
  }

  if ((rs.settings ?? 0) > (ls.settings ?? 0)) {
    const s = remote.settings;
    out.settings = {
      ...local.settings, ...s,
      completeSound: keepLocalSound(s.completeSound, local.settings.completeSound),
      dailyGoalSound: keepLocalSound(s.dailyGoalSound, local.settings.dailyGoalSound),
      weeklyGoalSound: keepLocalSound(s.weeklyGoalSound, local.settings.weeklyGoalSound),
    };
  }
  if ((rs.viewOptions ?? 0) > (ls.viewOptions ?? 0)) out.viewOptions = remote.viewOptions;

  // Activity: union by id, newest first.
  const act = new Map<string, Activity>();
  for (const a of [...local.activity, ...remote.activity]) act.set(a.id, a);
  out.activity = [...act.values()].sort((a, b) => b.at - a.at || (a.id < b.id ? -1 : 1)).slice(0, 5000);

  // Counters: newest value per device, then the sum over devices.
  out.counts = { ...remote.counts };
  for (const [dev, mine] of Object.entries(local.counts ?? {})) {
    const theirs = out.counts[dev] ?? {}, both = { ...theirs };
    for (const [k, v] of Object.entries(mine)) if (!theirs[k] || v.t >= theirs[k].t) both[k] = v;
    out.counts[dev] = both;
  }
  const total: Record<string, number> = {};
  for (const c of Object.values(out.counts)) for (const [k, v] of Object.entries(c)) total[k] = (total[k] ?? 0) + v.n;
  out.points = Math.max(0, total.points ?? 0);
  delete total.points;
  out.completions = Object.fromEntries(Object.entries(total).map(([d, n]) => [d, Math.max(0, n)]));

  out.goalHit = { ...remote.goalHit, ...local.goalHit };
  out.pointsLog = local.pointsLog.length >= remote.pointsLog.length ? local.pointsLog : remote.pointsLog;
  out.stamps = stamps;
  out.tombs = tombs;
  return out;
}

/** Does the merged state contain anything the cloud copy doesn't have yet? */
export function needsPush(merged: DataState, remote: DataState | null): boolean {
  if (!remote) return true;
  const rs = remote.stamps ?? {}, rt = remote.tombs ?? {};
  for (const [k, v] of Object.entries(merged.stamps ?? {})) if ((rs[k] ?? 0) < v) return true;
  for (const [k, v] of Object.entries(merged.tombs ?? {})) if ((rt[k] ?? 0) < v) return true;
  for (const [dev, days] of Object.entries(merged.counts ?? {})) for (const [k, v] of Object.entries(days)) if ((remote.counts?.[dev]?.[k]?.t ?? 0) < v.t) return true;
  return merged.activity.length > 0 && merged.activity[0].id !== remote.activity[0]?.id;
}

/** Copy for the cloud: file bytes stay on the device (Firestore documents are limited to 1 MB). */
export function forCloud(s: DataState): DataState {
  const strip = (cs: Comment[]) => cs.map((c) => (c.attachment ? { ...c, attachment: { ...c.attachment, dataUrl: '' } } : c));
  const sound = (r: SoundRef): SoundRef => (r.kind === 'custom' ? { ...r, dataUrl: '' } : r);
  const tombCutoff = Date.now() - 90 * 86400000; // forget deletions older than 90 days
  const { device: _own, ...rest } = s;
  return {
    ...rest,
    tasks: s.tasks.map((t) => (t.comments.some((c) => c.attachment) ? { ...t, comments: strip(t.comments) } : t)),
    projects: s.projects.map((p) => (p.comments.some((c) => c.attachment) ? { ...p, comments: strip(p.comments) } : p)),
    settings: { ...s.settings, completeSound: sound(s.settings.completeSound), dailyGoalSound: sound(s.settings.dailyGoalSound), weeklyGoalSound: sound(s.settings.weeklyGoalSound) },
    activity: s.activity.slice(0, 1500),
    pointsLog: s.pointsLog.slice(0, 300),
    tombs: Object.fromEntries(Object.entries(s.tombs ?? {}).filter(([, v]) => v > tombCutoff)),
  };
}
