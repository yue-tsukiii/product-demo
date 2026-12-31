import { mix } from "../../lib/time";
// One poster, laid out for four shapes. Any shape in between is interpolated,
// so dragging the artboard reflows it instead of stretching it.
export type Piece = { x: number; y: number; s: number };
export type Layout = { title: Piece; flower: Piece; date: Piece; label: Piece };
const TITLE_W = 2.36; // width of "Flora" in em, tracked
const anchors: [number, (w: number, h: number) => Layout][] = [
  [9 / 16, (w, h) => ({ title: { x: 0.06 * w, y: 0.05 * w, s: (0.88 * w) / TITLE_W }, flower: { x: 0.6 * w, y: 0.56 * h, s: 0.55 * w }, date: { x: 0.07 * w, y: h - 0.075 * w, s: 0.15 * w }, label: { x: 0.07 * w, y: h - 0.235 * w, s: 0.1 * w } })],
  [4 / 5, (w, h) => ({ title: { x: 0.055 * w, y: 0.05 * w, s: (0.89 * w) / TITLE_W }, flower: { x: 0.69 * w, y: 0.62 * h, s: 0.42 * w }, date: { x: 0.06 * w, y: h - 0.06 * w, s: 0.118 * w }, label: { x: 0.06 * w, y: h - 0.17 * w, s: 0.08 * w } })],
  [1, (w, h) => ({ title: { x: 0.05 * w, y: 0.05 * w, s: (0.78 * w) / TITLE_W }, flower: { x: 0.71 * w, y: 0.7 * h, s: 0.39 * w }, date: { x: 0.055 * w, y: h - 0.055 * w, s: 0.105 * w }, label: { x: 0.055 * w, y: h - 0.17 * w, s: 0.07 * w } })],
  [16 / 9, (w, h) => ({ title: { x: 0.035 * w, y: 0.06 * h, s: (0.56 * w) / TITLE_W }, flower: { x: 0.8 * w, y: 0.57 * h, s: 0.45 * h }, date: { x: 0.04 * w, y: h - 0.07 * h, s: 0.13 * h }, label: { x: 0.04 * w, y: h - 0.215 * h, s: 0.09 * h } })],
];
export const layoutFor = (w: number, h: number): Layout => {
  const a = Math.log(w / h);
  let i = anchors.findIndex(([r]) => a <= Math.log(r));
  if (i < 0) i = anchors.length - 1;
  const lo = anchors[Math.max(0, i - 1)], hi = anchors[i];
  const span = Math.log(hi[0]) - Math.log(lo[0]);
  const p = span ? Math.min(1, Math.max(0, (a - Math.log(lo[0])) / span)) : 1;
  const A = lo[1](w, h), B = hi[1](w, h);
  const m = (k: keyof Layout): Piece => ({ x: mix(A[k].x, B[k].x, p), y: mix(A[k].y, B[k].y, p), s: mix(A[k].s, B[k].s, p) });
  return { title: m("title"), flower: m("flower"), date: m("date"), label: m("label") };
};
