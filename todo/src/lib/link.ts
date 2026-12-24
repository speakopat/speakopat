// The to-do list runs in a frame inside Speakopat. This is everything it asks the site for:
// who is signed in, that person's own cloud document, and the site-wide reminders.
import type { DataState } from '../types';

export interface Who { id: string; name: string; mail: string }
export interface Command { t: 'done' | 'add'; id?: string; text?: string }
export interface SiteLink {
  who(): Promise<Who>;
  online(): boolean;
  listen(onData: (json: string | null, fromCache: boolean) => void, onError: (e: unknown) => void): () => void;
  /** Reads the newest cloud copy, calls `fn` with it and saves what it returns (null = nothing to save). */
  save(fn: (json: string | null) => string | null): Promise<string | null>;
  plan(owner: string, state: DataState): void;
  open(fns: { who(w: Who): void; command(c: Command): void; theme(): void }): () => void;
  dark(): boolean;
  ask(): Promise<boolean>;
  go(hash: string): void;
}
export const link = (window.parent as unknown as { SPKTODO?: { link?: SiteLink } }).SPKTODO!.link!;
