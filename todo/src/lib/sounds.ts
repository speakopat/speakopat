// Built-in sounds are synthesized with Web Audio (no audio files shipped).
// Custom sounds are user-uploaded audio stored as data URLs.
import type { SoundRef } from '../types';

type Note = [freq: number, start: number, dur: number, type?: OscillatorType, gain?: number];

export const BUILTIN_SOUNDS: { id: string; name: string; notes: Note[] }[] = [
  { id: 'pop', name: 'Pop', notes: [[880, 0, 0.08, 'sine', 0.5], [1320, 0.05, 0.08, 'sine', 0.3]] },
  { id: 'chime', name: 'Chime', notes: [[1046.5, 0, 0.6, 'sine'], [1568, 0.08, 0.7, 'sine', 0.4]] },
  { id: 'ding', name: 'Ding', notes: [[1760, 0, 0.5, 'triangle', 0.5]] },
  { id: 'bubble', name: 'Bubble', notes: [[500, 0, 0.06, 'sine'], [700, 0.06, 0.06, 'sine'], [1000, 0.12, 0.1, 'sine']] },
  { id: 'click', name: 'Soft click', notes: [[2400, 0, 0.03, 'square', 0.15]] },
  { id: 'coin', name: 'Coin', notes: [[988, 0, 0.08, 'square', 0.25], [1319, 0.08, 0.35, 'square', 0.25]] },
  { id: 'marimba', name: 'Marimba', notes: [[523.3, 0, 0.25, 'sine'], [784, 0.1, 0.3, 'sine']] },
  { id: 'success', name: 'Success', notes: [[523.3, 0, 0.12, 'triangle'], [659.3, 0.12, 0.12, 'triangle'], [784, 0.24, 0.3, 'triangle']] },
  { id: 'fanfare', name: 'Fanfare', notes: [[523.3, 0, 0.15, 'sawtooth', 0.2], [659.3, 0.15, 0.15, 'sawtooth', 0.2], [784, 0.3, 0.15, 'sawtooth', 0.2], [1046.5, 0.45, 0.6, 'sawtooth', 0.25]] },
  { id: 'trophy', name: 'Trophy', notes: [[784, 0, 0.15, 'triangle'], [784, 0.17, 0.1, 'triangle'], [1046.5, 0.3, 0.2, 'triangle'], [1318.5, 0.5, 0.2, 'triangle'], [1568, 0.7, 0.7, 'triangle']] },
  { id: 'levelup', name: 'Level up', notes: [[392, 0, 0.1, 'square', 0.2], [523.3, 0.1, 0.1, 'square', 0.2], [659.3, 0.2, 0.1, 'square', 0.2], [784, 0.3, 0.1, 'square', 0.2], [1046.5, 0.4, 0.4, 'square', 0.2]] },
  { id: 'bell', name: 'Bell', notes: [[880, 0, 1.2, 'sine', 0.5], [1760, 0, 0.8, 'sine', 0.2], [2640, 0, 0.4, 'sine', 0.1]] },
];

let ctx: AudioContext | null = null;
let current: HTMLAudioElement | null = null;

export function playSound(ref: SoundRef, volume = 0.8): void {
  try {
    if (ref.kind === 'none') return;
    const playUrl = (url: string) => {
      current?.pause();
      current = new Audio(url);
      current.volume = Math.max(0, Math.min(1, volume));
      void current.play().catch(() => undefined);
    };
    if (ref.kind === 'custom') return playUrl(ref.dataUrl);
    const def = BUILTIN_SOUNDS.find((s) => s.id === ref.id);
    if (!def) return;
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const t0 = ctx.currentTime + 0.01;
    for (const [freq, start, dur, type = 'sine', g = 0.4] of def.notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t0 + start);
      gain.gain.exponentialRampToValueAtTime(g * volume, t0 + start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + start + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0 + start);
      osc.stop(t0 + start + dur + 0.05);
    }
  } catch {
    /* audio unavailable */
  }
}

export function soundName(ref: SoundRef): string {
  if (ref.kind === 'none') return 'No sound';
  if (ref.kind === 'custom') return ref.name;
  return BUILTIN_SOUNDS.find((s) => s.id === ref.id)?.name ?? ref.id;
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result));
    r.onerror = () => rej(r.error);
    r.readAsDataURL(file);
  });
}
