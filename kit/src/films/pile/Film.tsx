import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { inOut, leave, mix, out, seg, span, track, zoom } from "../../lib/time";
import { CJK, Flank, Rect, useAdvances } from "../../lib/parts";
import { AMT, Bill, makeMesh, money, Print, Receipt, warp } from "./Receipt";

export const PILE_SECONDS = 12.6;
const C = { green: "#0FA862", ink: "#10241B", yellow: "#FFCF24", orange: "#FF6233", paper: "#FFFFFF" };
const W = 1920, H = 1080, K = 0.62;
const CAT = [{ n: "Meals", c: C.yellow }, { n: "Travel", c: C.green }, { n: "Hotel", c: C.orange }];
const SHADOW = "rgba(6,38,22,0.26)";
const heavy = { fontFamily: CJK, fontWeight: 900, letterSpacing: "-0.03em" } as const;

// pile: where it lands on the desk. slot: place in the 4 × 2 grid. ord: place in its column.
type Item = Bill & { pile: { x: number; y: number; r: number }; slot: number; ord: number; land: number };
const BILLS: Item[] = [
  { name: "Ramen House", lines: [["Ramen ×2", "32.00"], ["Egg ×2", "6.00"]], amt: 38, cat: 0, pile: { x: 900, y: 560, r: -9 }, slot: 5, ord: 0, land: 0 },
  { name: "Northline Air", lines: [["JFK → SFO", "Seat 22A"], ["1 adult", "553.00"]], amt: 553, cat: 1, pile: { x: 330, y: 330, r: 17 }, slot: 0, ord: 0, land: 1.36 },
  { name: "Harbor Hotel", lines: [["King room", "1 night"], ["Room", "438.00"]], amt: 438, cat: 2, pile: { x: 1590, y: 360, r: -21 }, slot: 3, ord: 0, land: 1.47 },
  { name: "City Ride", lines: [["SFO → Hotel", "13 mi"], ["Fare", "45.20"]], amt: 45.2, cat: 1, pile: { x: 1290, y: 780, r: 24 }, slot: 6, ord: 1, land: 1.57 },
  { name: "Corner Café", lines: [["Lunch ×2", "44.00"], ["Coffee ×2", "8.00"]], amt: 52, cat: 0, pile: { x: 480, y: 800, r: -28 }, slot: 4, ord: 1, land: 1.67 },
  { name: "Blue Plate", lines: [["Dinner ×3", "98.00"], ["Drinks", "28.50"]], amt: 126.5, cat: 0, pile: { x: 1130, y: 260, r: 12 }, slot: 2, ord: 2, land: 1.77 },
  { name: "Hill Inn", lines: [["Twin room", "1 night"], ["Room", "396.00"]], amt: 396, cat: 2, pile: { x: 1700, y: 830, r: 13 }, slot: 7, ord: 1, land: 1.86 },
  { name: "Yellow Taxi", lines: [["Hotel → Client", "5 mi"], ["Fare", "27.80"]], amt: 27.8, cat: 1, pile: { x: 690, y: 250, r: -16 }, slot: 1, ord: 2, land: 1.95 },
];
const MESH = BILLS.map((_, i) => makeMesh([4, 11, 23, 31, 47, 58, 66, 79][i]));
const SUM = [0, 1, 2].map((c) => BILLS.filter((b) => b.cat === c).reduce((a, b) => a + b.amt, 0));
const COUNT = [0, 1, 2].map((c) => BILLS.filter((b) => b.cat === c).length);
const TOTAL = SUM.reduce((a, b) => a + b, 0);
const PS = 1.42, GS = 1.3, CS = 1.36;
const SNAP = 3.5, SORT = 6.35, FORM = 7.9, HAND = 9.75, NAME = 11.0;
const grid = (s: number) => ({ x: 240 + (s % 4) * 480, y: s < 4 ? 278 : 798 });
const colAt = (b: Item) => ({ x: b.cat * 640 + 320, y: 672 + b.ord * 118, r: [-3, 2.5, -1.5][b.ord] });
const goCol = (b: Item) => SORT + 0.2 + b.ord * 0.1 + b.cat * 0.05;

// One camera over the desk. During the photo, the phone is locked to it, so the viewfinder shows the real pile.
const heroR = (BILLS[0].pile.r * Math.PI) / 180, hw = warp(MESH[0], K, AMT), hx = (hw[0] - 150) * PS, hy = (hw[1] - 170) * PS;
const MAC = { x: BILLS[0].pile.x + hx * Math.cos(heroR) - hy * Math.sin(heroR), y: BILLS[0].pile.y + hx * Math.sin(heroR) + hy * Math.cos(heroR) };
const cam = (t: number) => {
  const p = seg(t, 0, 1.12, Easing.bezier(0.42, 0.03, 0.1, 1));
  const v = track(t, { z: 1, sx: 960, r: 0 }, [{ at: 2.3, dur: 0.75, to: { z: 0.64, sx: 865 } }, { at: 4.1, dur: 0.6, to: { z: 1, sx: 960 } }]);
  return { x: mix(MAC.x, 960, p), y: mix(MAC.y, 540, p), z: zoom(5.6, 1, p) * v.z, sx: v.sx, z2: v.z, r: mix(9, 0, p) };
};

const Scene = ({ t, adv }: { t: number; adv: number[] }) => {
  const wide = (s: string, size: number) => [...s].reduce((a, g) => a + (adv["0123456789.,$".indexOf(g)] ?? 0.3), 0) * size;
  const c = cam(t);
  const sweep = mix(-60, 1990, seg(t, 4.72, 5.62, Easing.bezier(0.45, 0.1, 0.55, 0.9)));

  const bill = (b: Item, i: number) => {
    const g = grid(b.slot), at = 4.78 + (b.slot % 4) * 0.2, u = seg(t, at, at + 0.6), q = colAt(b), v = seg(t, goCol(b), goCol(b) + 0.5, inOut);
    const drop = i === 0 ? 1 : seg(t, b.land - 0.4, b.land, Easing.bezier(0.5, 0, 0.9, 0.6)), air = 1 - drop;
    if (drop <= 0) return null;
    const hit = i ? seg(t, b.land, b.land + 0.35) : 1;
    const k = mix(i ? 0.95 : 0.8, K, i ? hit : seg(t, 0, 0.9)) * (1 - u), off = seg(t, FORM - 0.16, FORM + 0.22, leave);
    const x = mix(mix(b.pile.x + air * (b.pile.x - 960) * 0.8, g.x, u), q.x, v), y = mix(mix(b.pile.y - air * 500, g.y, u), q.y, v) + 900 * off;
    const s = mix(mix(PS * (1 + 1.1 * air), GS, u), CS, v) * (1 + 0.05 * Math.sin(Math.PI * v)), r = mix(mix(b.pile.r + air * 60 * (i % 2 ? 1 : -1), 0, u), q.r, v);
    const mark = seg(t, at + 0.55, at + 0.85, inOut);
    return <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Receipt m={MESH[i]} k={k} id={`print${i}`} rot={r} lift={11 + 26 * air} shadow="#062616" mark={mark} color={CAT[b.cat].c} /></g>;
  };

  // ---------- 0–6.5 the desk, the photo, the scan ----------
  const Desk = () => {
    const gone = seg(t, 2.25, 2.75, leave);
    const pw = W * c.z2, ph = H * c.z2, strip = 190 * (c.z2 / 0.64), px = c.sx - pw / 2, rise = 1150 * (1 - seg(t, 2.35, 3.0));
    const body: Rect = { cx: c.sx + strip / 2, cy: 540, w: pw + strip + 60, h: ph + 60 };
    const press = seg(t, SNAP - 0.08, SNAP, out) * (1 - seg(t, SNAP + 0.06, SNAP + 0.3));
    const flash = t < SNAP ? 0 : 1 - seg(t, SNAP + 0.05, SNAP + 0.45, inOut);
    const sh = { x: px + pw + strip / 2 + 8, y: 540 + rise }, bx = body.cx - body.w / 2, by = body.cy - body.h / 2 + rise, py = 540 - ph / 2 + rise;
    const reach = seg(t, 2.95, SNAP - 0.08, inOut) * (1 - seg(t, SNAP + 0.12, SNAP + 0.5, leave));
    const ir = 62 * (1 - seg(c.z2, 0.7, 1, (n) => n)), m = 46, L = 90, br = span(t, 3.0, 4.35, 0.35, 0.25);
    return (
      <g>
        <rect width={W} height={H} fill={C.green} />
        {sweep > -40 && <rect width={Math.max(0, sweep)} height={H} fill={C.ink} />}
        <g transform={`translate(${c.sx} 540) scale(${c.z}) rotate(${c.r}) translate(${-c.x} ${-c.y})`}>
          {t < 2.8 && ["Expense", "report"].map((w, i) => <text key={w} x={56} y={462 + i * 440 + 1000 * (1 - seg(t, 0.2 + i * 0.07, 0.85 + i * 0.07)) - 1500 * gone} fontSize={452} fill={C.yellow} style={{ ...heavy, letterSpacing: "-0.05em" }}>{w}</text>)}
          {BILLS.map((b, i) => (t < SORT ? bill(b, i) : null))}
        </g>
        {sweep > -40 && sweep < 1960 && <rect x={sweep - 16} width={32} height={H} fill={C.yellow} />}
        {t > 2.35 && t < 4.75 && <g>
          <Flank rect={body} left="Sn" right="ap" p={span(t, SNAP, 4.35, 0.3, 0.25)} pr={span(t, SNAP + 0.12, 4.35, 0.3, 0.25)} size={150} gap={18} fill={C.yellow} />
          <path fillRule="evenodd" fill={C.ink} d={`M${bx + 90} ${by}h${body.w - 180}a90 90 0 0 1 90 90v${body.h - 180}a90 90 0 0 1 -90 90h${-(body.w - 180)}a90 90 0 0 1 -90 -90v${-(body.h - 180)}a90 90 0 0 1 90 -90ZM${px + ir} ${py}h${pw - ir}v${ph}h${-(pw - ir)}a${ir} ${ir} 0 0 1 ${-ir} ${-ir}v${-(ph - 2 * ir)}a${ir} ${ir} 0 0 1 ${ir} ${-ir}Z`} />
          <path fill="none" stroke={C.paper} strokeWidth={9} strokeLinecap="round" opacity={br} d={[[px + m, py + m, 1, 1], [px + pw - m, py + m, -1, 1], [px + m, py + ph - m, 1, -1], [px + pw - m, py + ph - m, -1, -1]].map(([x, y, a, b]) => `M${x} ${y + b * L}V${y}H${x + a * L}`).join("")} />
          {flash > 0 && <path fill={C.paper} opacity={flash} d={`M${px + ir} ${py}h${pw - ir}v${ph}h${-(pw - ir)}a${ir} ${ir} 0 0 1 ${-ir} ${-ir}v${-(ph - 2 * ir)}a${ir} ${ir} 0 0 1 ${ir} ${-ir}Z`} />}
          <circle cx={sh.x} cy={sh.y} r={74} fill="none" stroke={C.paper} strokeWidth={10} /><circle cx={sh.x} cy={sh.y} r={56 * (1 - 0.2 * press)} fill={C.paper} />
          {reach > 0 && <g transform={`translate(${mix(1900, sh.x + 6, reach)} ${mix(1450, sh.y - 34, reach)}) rotate(-24) scale(${1 - 0.05 * press})`}>
            <rect x={-82} y={0} width={164} height={1100} rx={82} fill={C.orange} /><rect x={-48} y={20} width={96} height={112} rx={44} fill="#FFB59C" />
          </g>}
        </g>}
      </g>
    );
  };

  // ---------- 6.5–13 columns fold into the form, the form is handed over and becomes the mark ----------
  const sheet = track(t, { cx: 960, cy: 540, w: W, h: H, icon: 0, r: 0 }, [
    { at: HAND, dur: 0.65, to: { w: 860, h: 484, r: -4 } },
    { at: HAND + 0.65, dur: 0.7, to: { r: -1.5 }, ease: (n) => n },
    { at: NAME, dur: 0.6, to: { cx: 400, cy: 465, w: 350, h: 480, icon: 1, r: 0 } },
  ]);
  const Form = () => {
    const fy = seg(t, FORM, FORM + 0.5, inOut), fx = seg(t, FORM + 0.18, FORM + 0.78, inOut), z = sheet.w / W, X = (n: number) => sheet.cx - sheet.w / 2 + n * z, Y = (n: number) => sheet.cy - sheet.h / 2 + n * z;
    const txt = 1 - seg(t, NAME - 0.02, NAME + 0.16, (n) => n), head = seg(t, FORM + 0.55, FORM + 1.05), tot = seg(t, FORM + 0.75, FORM + 1.25), roll = seg(t, FORM + 0.75, FORM + 1.45);
    const sum = "$" + money(TOTAL * roll), end = seg(t, NAME, NAME + 0.55, inOut);
    const cols = CAT.map((k, i) => {
      const up = seg(t, SORT + i * 0.09, SORT + 0.5 + i * 0.09, inOut);
      const a = { x: i * 640, y: H * (1 - up), w: 641, h: H }, b = { x: 90, y: 250 + i * 162, w: 1740, h: 152 };
      const ico = { x: sheet.cx - sheet.w / 2 + 46, y: sheet.cy - sheet.h / 2 + 62 + i * 88, w: [258, 200, 230][i], h: 58 };
      const m = { x: X(mix(a.x, b.x, fx)), y: Y(mix(a.y, b.y, fy)), w: mix(a.w, b.w, fx) * z, h: mix(a.h, b.h, fy) * z };
      const e = sheet.icon;
      return { ...k, up, x: mix(m.x, ico.x, e), y: mix(m.y, ico.y, e), w: mix(m.w, ico.w, e), h: mix(m.h, ico.h, e) };
    });
    const teeth = [...Array(7)].map((_, i) => `L${sheet.cx + sheet.w / 2 - (i + 0.5) * (sheet.w / 7)} ${sheet.cy + sheet.h / 2 + 34 * sheet.icon}L${sheet.cx + sheet.w / 2 - (i + 1) * (sheet.w / 7)} ${sheet.cy + sheet.h / 2}`).join("");
    const L = sheet.cx - sheet.w / 2, T = sheet.cy - sheet.h / 2;
    return (
      <g>
        {t < SORT + 0.7 && Desk()}
        {t > FORM && <rect width={W} height={H} fill={t > HAND ? C.orange : C.paper} />}
        {end > 0 && <rect y={H * (1 - end)} width={W} height={H + 4} fill={C.green} />}
        {t > HAND && ["Hand it to", "finance"].map((w, i) => { // out from behind the sheet, one line above it and one below
          const q = span(t, HAND + 0.3 + i * 0.1, NAME + 0.1, 0.5, 0.25), edge = 540 + (i ? 242 : -242);
          return q > 0.001 && <g key={w} clipPath={`url(#hand${i})`}>
            <clipPath id={`hand${i}`}><rect x={-100} y={i ? edge : -400} width={2200} height={i ? 800 : edge + 400} transform={`rotate(${sheet.r} 960 540)`} /></clipPath>
            <text x={960} y={(i ? 1040 : 246) + (i ? -290 : 290) * (1 - q)} textAnchor="middle" fontSize={278} fill={C.ink} style={heavy}>{w}</text>
          </g>;
        })}
        <g transform={`rotate(${sheet.r} ${sheet.cx} ${sheet.cy})`}>
          {t > HAND && <path d={`M${L} ${T}H${L + sheet.w}V${T + sheet.h}${teeth}Z`} fill={SHADOW} transform="translate(20 24)" />}
          {t > HAND && <path d={`M${L} ${T}H${L + sheet.w}V${T + sheet.h}${teeth}Z`} fill={C.paper} />}
          {cols.map((k, i) => {
            const live = BILLS.filter((b) => b.cat === i).reduce((a, b) => a + b.amt * seg(t, goCol(b) + 0.35, goCol(b) + 0.62, inOut), 0), s = money(live), full = wide(s, 1);
            const fq = seg(t, FORM - 0.04, FORM + 0.26, inOut), nz = mix(180, 92, fq), sz = mix(136, 100, fq), late = 420 * (1 - seg(t, SORT + 0.68 + i * 0.05, SORT + 1.1 + i * 0.05));
            return (
              <g key={i}>
                <clipPath id={`col${i}`}><rect x={k.x} y={k.y} width={k.w} height={k.h} /></clipPath>
                <rect x={k.x} y={k.y} width={k.w} height={k.h} fill={k.c} />
                <g clipPath={`url(#col${i})`} fill={C.ink} style={heavy} opacity={txt}>
                  <text x={k.x + 42 * z} y={k.y + (mix(200, 108, fy) - late) * z} fontSize={nz * z}>{k.n}</text>
                  <text x={mix(k.x + 46 * z, k.x + k.w - (46 + full * 100) * z, fq)} y={k.y + (mix(345, 112, fy ** 4) - late) * z} fontSize={sz * z}>{s}</text>
                  {fx > 0.5 && <text x={X(820)} y={k.y + (108 + 160 * (1 - seg(t, FORM + 0.7 + i * 0.07, FORM + 1.1 + i * 0.07))) * z} fontSize={64 * z}>{COUNT[i]} receipts</text>}
                </g>
              </g>
            );
          })}
          {t < FORM + 0.6 && BILLS.map((b, i) => ({ b, i })).sort((p, q) => p.b.ord - q.b.ord).map(({ b, i }) => {
            const inside = t > goCol(b) + 0.5;
            return inside ? <g key={i} clipPath={`url(#col${b.cat})`}>{bill(b, i)}</g> : bill(b, i);
          })}
          {head > 0 && txt > 0 && <g fill={C.ink} style={heavy} opacity={txt}>
            <clipPath id="hd"><rect x={X(0)} y={Y(40)} width={W * z} height={196 * z} /></clipPath>
            <g clipPath="url(#hd)"><text x={X(84)} y={Y(192 + 200 * (1 - head))} fontSize={132 * z}>Expense report</text><text x={X(1826)} y={Y(186 + 200 * (1 - head))} fontSize={64 * z} textAnchor="end">Dec · 8 receipts</text></g>
            <clipPath id="tt"><rect x={X(0)} y={Y(742)} width={W * z} height={338 * z} /></clipPath>
            <g clipPath="url(#tt)"><text x={X(90)} y={Y(970 + 330 * (1 - tot))} fontSize={120 * z}>Total</text><text x={X(1836)} y={Y(990 + 330 * (1 - tot))} fontSize={284 * z} textAnchor="end" style={{ letterSpacing: "-0.05em" }}>{sum}</text></g>
          </g>}
          {sheet.icon > 0.6 && <path d={`M${L + 60} ${T + 396}l48 44l96 -96`} fill="none" stroke={C.ink} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1.2" strokeDashoffset={1.2 * (1 - seg(t, NAME + 0.62, NAME + 0.95))} />}
        </g>
        {end > 0 && <g fill={C.yellow} style={heavy}>
          <text x={632} y={702 + 900 * (1 - seg(t, NAME + 0.36, NAME + 0.95))} fontSize={690} style={{ letterSpacing: "-0.05em" }}>Pile</text>
          <text x={225} y={955 + 300 * (1 - seg(t, NAME + 0.62, NAME + 1.08))} fontSize={117} fill={C.paper}>One photo, expenses done</text>
        </g>}
      </g>
    );
  };
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>{BILLS.map((b, i) => <Print key={i} b={b} id={`print${i}`} ink={C.ink} />)}</defs>
      {t < SORT ? Desk() : Form()}
    </svg>
  );
};
export const PileFilm = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), adv = useAdvances("0123456789.,$", 900, -0.03);
  return <AbsoluteFill style={{ background: C.green }}>{adv && <Scene t={f / fps} adv={adv} />}</AbsoluteFill>;
};
