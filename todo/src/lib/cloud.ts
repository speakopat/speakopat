// Live sync with the signed-in Speakopat account. Data stays local-first: the list works offline
// and merges with the account copy whenever it can. Without an account it stays on this device.
import { useSyncExternalStore } from 'react';
import type { DataState } from '../types';
import { applyRemote, flush, forget, getState, load, subscribe } from '../store';
import { link, type Who } from './link';
import { forCloud, merge, needsPush } from './merge';

export interface CloudState {
  user: Who | null;
  status: 'off' | 'syncing' | 'synced' | 'offline' | 'error';
  lastSync: number | null;
  error: string | null;
  /** Open tasks made on this device before signing in. */
  guest: number;
}
let cs: CloudState = { user: null, status: 'off', lastSync: null, error: null, guest: 0 };
const listeners = new Set<() => void>();
function setCloud(p: Partial<CloudState>) {
  cs = { ...cs, ...p };
  listeners.forEach((l) => l());
}
export function useCloud(): CloudState {
  return useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), () => cs);
}

const MAX = 900_000;
function parse(raw: string | null): DataState | null {
  try {
    const data = raw ? JSON.parse(raw) : null;
    return data?.version === 1 && Array.isArray(data.tasks) ? (data as DataState) : null;
  } catch {
    return null;
  }
}
class TooLarge extends Error {}

let timer: number | undefined;
let stop: (() => void) | null = null;
let busy = false;
let again = false;

async function push() {
  if (!cs.user) return;
  if (busy) { again = true; return; }
  busy = true;
  setCloud({ status: 'syncing' });
  try {
    await link.save((json) => {
      const remote = parse(json);
      if (json && !remote) throw new Error('The list in your account could not be read');
      const merged = remote ? merge(getState(), remote) : getState();
      const payload = forCloud(merged);
      if (!needsPush(payload, remote)) return null;
      const out = JSON.stringify(payload);
      if (new Blob([out]).size > MAX) throw new TooLarge();
      return out;
    });
    setCloud({ status: 'synced', lastSync: Date.now(), error: null });
  } catch (e) {
    const code = (e as { code?: string })?.code ?? '';
    if (e instanceof TooLarge) setCloud({ status: 'error', error: 'Your list is too large to save in your account. Delete old projects or completed tasks.' });
    else if (!navigator.onLine || code === 'unavailable') setCloud({ status: 'offline', error: null });
    else setCloud({ status: 'error', error: code === 'permission-denied' ? 'Your account cannot save the list yet. It is safe on this device.' : 'Could not save to your account. It is safe on this device and will be tried again.' });
  } finally {
    busy = false;
    if (again) { again = false; schedule(); }
  }
}
function schedule(ms = 1500) {
  clearTimeout(timer);
  timer = window.setTimeout(() => void push(), ms);
}

export function startCloud(who: Who) {
  stop?.();
  setCloud({ user: who, status: 'syncing', error: null });
  void load('guest').then((g) => setCloud({ guest: guestTasks(g).length }));
  let applying = false;
  const unRemote = link.listen((json, fromCache) => {
    const remote = parse(json);
    if (remote) {
      const local = getState(), merged = merge(local, remote);
      applying = true;
      if (needsPush(forCloud({ ...remote }), forCloud(local))) applyRemote(merged);
      applying = false;
    }
    // An old or empty offline copy says nothing about the account: only push after hearing from the server.
    if (!fromCache) schedule(0);
  }, () => setCloud({ status: navigator.onLine ? 'error' : 'offline', error: navigator.onLine ? 'Your account cannot be reached. The list is safe on this device.' : null }));
  const unLocal = subscribe(() => { if (!applying) schedule(); });
  const online = () => schedule(0);
  window.addEventListener('online', online);
  stop = () => { unRemote(); unLocal(); clearTimeout(timer); window.removeEventListener('online', online); stop = null; };
}
export const syncNow = () => schedule(0);

const guestTasks = (g: DataState | null) => (g?.tasks ?? []).filter((t) => !t.id.startsWith('welcome-') && !t.completed);
/** Move what was written on this device without an account into the signed-in account. */
export async function adoptGuest() {
  const g = await load('guest');
  if (!g || !cs.user) return;
  applyRemote(merge(getState(), { ...g, tasks: g.tasks.filter((t) => !t.id.startsWith('welcome-')), stamps: { ...g.stamps, settings: 0, viewOptions: 0 } }));
  flush();
  await forget('guest');
  setCloud({ guest: 0 });
  schedule(0);
}
