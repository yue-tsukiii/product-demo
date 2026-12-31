import { Easing } from "remotion";
// All timing is in seconds, so a film can change fps without being re-timed.
export const out = Easing.bezier(0.16, 1, 0.3, 1); // arrive: fast, then a long settle
export const inOut = Easing.bezier(0.76, 0, 0.24, 1); // travel between two places on screen
export const leave = Easing.bezier(0.7, 0, 0.84, 0); // exit: accelerate away
export const seg = (t: number, a: number, b: number, e: (n: number) => number = out) => e(Math.min(1, Math.max(0, (t - a) / (b - a))));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
/** Zooms must move by a constant ratio, otherwise the end of a pull-back crawls. */
export const zoom = (a: number, b: number, p: number) => Math.exp(mix(Math.log(a), Math.log(b), p));
/** In and out again: 0 -> 1 at a, back to 0 at b. */
export const span = (t: number, a: number, b: number, dIn = 0.55, dOut = 0.32) => seg(t, a, a + dIn) * (1 - seg(t, b - dOut, b, leave));
/** Piecewise track: hold each value until the next key begins to move. */
export type Key<T> = { at: number; dur: number; to: T; ease?: (n: number) => number };
export const track = <T extends Record<string, number>>(t: number, from: T, keys: Key<Partial<T>>[]): T => {
  const v: Record<string, number> = { ...from };
  for (const k of keys) {
    if (t <= k.at) break;
    const p = seg(t, k.at, k.at + k.dur, k.ease ?? inOut);
    for (const n in k.to) v[n] = mix(v[n], k.to[n] as number, p);
  }
  return v as T;
};
