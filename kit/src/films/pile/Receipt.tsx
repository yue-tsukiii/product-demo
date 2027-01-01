import { mix } from "../../lib/time";
import { CJK } from "../../lib/parts";
// A receipt is a triangle mesh. k = 1 crumpled, k = 0 flat. The print is mapped through every facet,
// so the same amount stays on the same paper while it is smoothed out.
export const RW = 300, RH = 340;
const NX = 3, NY = 4;
export type Pt = [number, number];
export type Bill = { name: string; lines: [string, string][]; amt: number; cat: 0 | 1 | 2 };
type Mesh = { rest: Pt[]; bent: Pt[]; tris: [number, number, number][]; tone: number[]; edge: number[] };
const rng = (s: number) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
export const makeMesh = (seed: number): Mesh => {
  const r = rng(seed * 7919 + 13); for (let i = 0; i < 5; i++) r();
  const id = (i: number, j: number) => j * (NX + 1) + i, rest: Pt[] = [], bent: Pt[] = [], z: number[] = [];
  const cw = RW / NX, ch = RH / NY;
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
    const ix = i > 0 && i < NX, iy = j > 0 && j < NY;
    const x = i * cw + (ix ? (r() - 0.5) * cw * 0.6 : 0), y = j * ch + (iy ? (r() - 0.5) * ch * 0.6 : 0);
    rest.push([x, y]);
    const pull = 0.8 + 0.12 * r(), corner = !ix && !iy ? 0.86 : 1;
    bent.push([RW / 2 + (x - RW / 2) * pull * corner + (r() - 0.5) * cw * 0.34, RH / 2 + (y - RH / 2) * pull * corner + (r() - 0.5) * ch * 0.34]);
    z.push(r() * 95);
  }
  const tris: [number, number, number][] = [], tone: number[] = [];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const a = id(i, j), b = id(i + 1, j), c = id(i, j + 1), d = id(i + 1, j + 1);
    (r() > 0.5 ? [[a, b, c], [b, d, c]] : [[a, b, d], [a, d, c]]).forEach((q) => tris.push(q as [number, number, number]));
  }
  for (const [a, b, c] of tris) {
    const u = [bent[b][0] - bent[a][0], bent[b][1] - bent[a][1], z[b] - z[a]], v = [bent[c][0] - bent[a][0], bent[c][1] - bent[a][1], z[c] - z[a]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const L = Math.hypot(...n) * (n[2] < 0 ? -1 : 1); n = n.map((q) => q / L);
    const lit = n[0] * -0.5 + n[1] * -0.55 + n[2] * 0.67; // light from the upper left
    tone.push(lit > 0.86 ? 0 : lit > 0.66 ? 1 : lit > 0.42 ? 2 : 3);
  }
  const edge = [...Array(NX + 1)].map((_, i) => id(i, 0)).concat([...Array(NY)].map((_, j) => id(NX, j + 1)), [...Array(NX)].map((_, i) => id(NX - 1 - i, NY)), [...Array(NY - 1)].map((_, j) => id(0, NY - 1 - j)));
  return { rest, bent, tris, tone, edge };
};
const TONES = [[255, 255, 255], [243, 242, 233], [224, 224, 211], [196, 199, 184]];
const at = (m: Mesh, k: number): Pt[] => m.rest.map((p, i) => [mix(p[0], m.bent[i][0], k), mix(p[1], m.bent[i][1], k)]);
const affine = (s: Pt[], d: Pt[]) => {
  const [[x0, y0], [x1, y1], [x2, y2]] = s, D = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
  const f = (n: 0 | 1) => { const a = ((d[1][n] - d[0][n]) * (y2 - y0) - (d[2][n] - d[0][n]) * (y1 - y0)) / D, b = ((d[2][n] - d[0][n]) * (x1 - x0) - (d[1][n] - d[0][n]) * (x2 - x0)) / D; return [a, b, d[0][n] - a * x0 - b * y0]; };
  const X = f(0), Y = f(1); return [X[0], Y[0], X[1], Y[1], X[2], Y[2]];
};
/** Where a point of the flat print sits on the crumpled paper. */
export const warp = (m: Mesh, k: number, [x, y]: Pt): Pt => {
  const P = at(m, k);
  for (const t of m.tris) {
    const [a, b, c] = t.map((i) => m.rest[i]), s = (p: Pt, q: Pt) => (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]);
    const u = s(a, b), v = s(b, c), w = s(c, a);
    if ((u >= 0 && v >= 0 && w >= 0) || (u <= 0 && v <= 0 && w <= 0)) { const A = affine([a, b, c], t.map((i) => P[i])); return [A[0] * x + A[2] * y + A[4], A[1] * x + A[3] * y + A[5]]; }
  }
  return [x, y];
};
export const money = (n: number) => n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
export const AMT: Pt = [150, 244];
export const Print = ({ b, id, ink }: { b: Bill; id: string; ink: string }) => (
  <g id={id} fill={ink} style={{ fontFamily: CJK, fontWeight: 800 }}>
    <text x={150} y={50} fontSize={34} textAnchor="middle">{b.name}</text>
    <path d="M20 70H280M20 158H280" stroke={ink} strokeWidth={3} strokeDasharray="8 6" />
    {b.lines.map(([l, r], i) => <g key={i} fontSize={21}><text x={20} y={104 + i * 33}>{l}</text><text x={280} y={104 + i * 33} textAnchor="end">{r}</text></g>)}
    <text x={20} y={190} fontSize={21}>Total</text>
    <text x={150} y={264} fontSize={64} textAnchor="middle" style={{ letterSpacing: "-0.045em" }}>${money(b.amt)}</text>
    {[...Array(34)].map((_, i) => <rect key={i} x={22 + i * 7.6} y={286} width={[2, 5, 3, 2, 4][(i * 7 + b.amt) % 5 | 0] || 3} height={34} />)}
  </g>
);
/** Draws around its own centre. lift moves the flat shadow away. mark 0→1 wipes the category colour under name and amount. */
export const Receipt = ({ m, k, id, lift = 14, shadow, mark = 0, color = "none", rot = 0 }: { m: Mesh; k: number; id: string; lift?: number; shadow: string; mark?: number; color?: string; rot?: number }) => {
  const P = at(m, k), flat = k < 0.004;
  const teeth = (a: Pt, b: Pt) => { // hangs off the bottom edge
    const n = 5, dx = (b[0] - a[0]) / n, dy = (b[1] - a[1]) / n, l = Math.hypot(dx, dy) || 1, h = 11;
    let d = `M${a[0]} ${a[1] - 1}`;
    for (let i = 0; i < n; i++) d += `L${a[0] + dx * (i + 0.5) - (dy / l) * h} ${a[1] + dy * (i + 0.5) + (dx / l) * h}L${a[0] + dx * (i + 1)} ${a[1] + dy * (i + 1)}`;
    return d + `L${b[0]} ${b[1] - 1}Z`;
  };
  const bottom = [...Array(NX)].map((_, i) => teeth(P[NY * (NX + 1) + i], P[NY * (NX + 1) + i + 1]));
  const shape = m.edge.map((i) => P[i].join(" ")).join("L");
  const a = (-rot * Math.PI) / 180, sx = lift * Math.cos(a) - lift * 1.2 * Math.sin(a), sy = lift * Math.sin(a) + lift * 1.2 * Math.cos(a);
  const tone = (i: number) => `rgb(${[0, 1, 2].map((c) => Math.round(mix(255, TONES[m.tone[i]][c], Math.min(1, k * 1.8)))).join(",")})`;
  return (
    <g transform={`translate(${-RW / 2} ${-RH / 2})`}>
      <g fill={shadow} opacity={0.26} transform={`translate(${sx} ${sy})`}><path d={`M${shape}Z`} />{bottom.map((d, i) => <path key={i} d={d} />)}</g>
      {bottom.map((d, i) => <path key={i} d={d} fill={flat ? "#fff" : tone((NY - 1) * NX * 2 + i * 2 + 1)} />)}
      {flat ? <>
        <path d={`M${shape}Z`} fill="#fff" />
        {mark > 0 && <><rect x={12} y={16} width={276 * mark} height={46} fill={color} /><rect x={12} y={204} width={276 * mark} height={74} fill={color} /></>}
        <use href={`#${id}`} />
      </> : m.tris.map((q, i) => {
        const d = q.map((n) => P[n]), g = [(d[0][0] + d[1][0] + d[2][0]) / 3, (d[0][1] + d[1][1] + d[2][1]) / 3];
        const wide = d.map(([x, y]) => { const l = Math.hypot(x - g[0], y - g[1]); return `${x + ((x - g[0]) / l) * 1.4} ${y + ((y - g[1]) / l) * 1.4}`; });
        const c = `${id}-${i}`;
        return <g key={i}><path d={`M${wide.join("L")}Z`} fill={tone(i)} /><clipPath id={c}><path d={`M${wide.join("L")}Z`} /></clipPath><g clipPath={`url(#${c})`}><use href={`#${id}`} transform={`matrix(${affine(q.map((n) => m.rest[n]), d).join(" ")})`} /></g></g>;
      })}
    </g>
  );
};
