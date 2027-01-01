import { AbsoluteFill, Audio, interpolateColors, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Easing } from "remotion";
import { inOut, leave, mix, out, seg, span, track, zoom } from "../../lib/time";
import { CJK, Flank, Handles, LATIN, Phone, Pointer, Rect, useAdvances, Drop } from "../../lib/parts";
import { Flower } from "./Flower";
import { layoutFor } from "./layout";

export const PLUCK_SECONDS = 20;
const C = { pink: "#FFBFDC", tomato: "#FF4718", deep: "#D9270B", ink: "#2C0716", white: "#FFFFFF" };
const FL = { a: C.tomato, b: C.deep, ink: C.ink, dot: C.pink };
const W = 1920, H = 1080, TR = -0.055;
const FULL: Rect = { cx: 960, cy: 540, w: W, h: H };

// ---- the artboard is one object from 2.6 s to the end ----
const boardA = (t: number): Rect => track(t, FULL, [
  { at: 2.6, dur: 0.85, to: { w: 640, h: 800 } },
]);
const boardB = (t: number): Rect => track(t, { cx: 960, cy: 540, w: 720, h: 720 }, [
  { at: 13.0, dur: 0.75, to: { w: 1200, h: 675 } },
  { at: 14.5, dur: 0.75, to: { w: 500, h: 889 } },
  { at: 15.95, dur: 0.7, to: { cx: 690, cy: 540, w: 462, h: 821 } },
  { at: 18.0, dur: 0.8, to: { cx: 960, cy: 540, w: 2000, h: 1125 } },
]);
// The camera only moves to look at what was lost.
const cam = (t: number) => track(t, { x: 960, y: 540, z: 1 }, [
  { at: 4.75, dur: 0.7, to: { x: 960, y: 846, z: 2.05 } },
  { at: 5.75, dur: 0.6, to: { x: 960, y: 540, z: 1 } },
  { at: 6.85, dur: 0.7, to: { x: 700, y: 420, z: 2.0 } },
]);
const seen = (t: number, r: Rect): Rect => { const c = cam(t); return { cx: 960 + (r.cx - c.x) * c.z, cy: 540 + (r.cy - c.y) * c.z, w: r.w * c.z, h: r.h * c.z }; };
const keptAt = (t: number): Rect => { const b = boardA(t), c = cropAt(t); return { cx: b.cx, cy: b.cy - c.b / 2, w: b.w - 2 * c.s, h: b.h - c.b }; };
const T_TURN = 7.95;
type Crop = { b: number; s: number };
const cropAt = (t: number): Crop => {
  if (t < 5.85) return { b: 160 * seg(t, 4.12, 4.5, leave), s: 0 };
  return { b: 160 * (1 - seg(t, 5.85, 6.15)), s: 95 * seg(t, 6.15, 6.5, leave) };
};

type P = { x: number; y: number; s: number; r?: number };
type Poster = { letters: P[]; flower: P; date: P; label: P };
const place = (b: Rect, adv: number[]): Poster => {
  const L = layoutFor(b.w, b.h), x0 = b.cx - b.w / 2, y0 = b.cy - b.h / 2;
  let x = x0 + L.title.x;
  const base = y0 + L.title.y + 0.73 * L.title.s;
  const letters = adv.map((a) => { const p = { x, y: base, s: L.title.s, r: 0 }; x += a * L.title.s; return p; });
  const m = (k: "flower" | "date" | "label"): P => ({ x: x0 + L[k].x, y: y0 + L[k].y, s: L[k].s });
  return { letters, flower: m("flower"), date: m("date"), label: m("label") };
};
const mixP = (a: P, b: P, p: number): P => ({ x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), s: mix(a.s, b.s, p), r: mix(a.r ?? 0, b.r ?? 0, p) });

const Pieces = ({ p, adv, fill, rot, bloom = 1, roll, word = "Flora", to }: { p: Poster; adv: number[]; fill: string; rot: number; bloom?: number; roll?: (i: number) => number; word?: string; to?: string }) => (
  <g>
    <g fill={fill} style={{ fontFamily: LATIN, fontWeight: 800 }}>
      {p.letters.map((l, i) => {
        const k = roll && to && word[i] !== to[i] ? roll(i) : 0, half = (adv[i] * l.s) / 2, mid = -0.36 * l.s;
        return (
          <g key={i} transform={`translate(${l.x + half} ${l.y + mid}) rotate(${l.r ?? 0}) translate(${-half} ${-mid})`}>
            {k > 0 ? (
              <g clipPath="url(#rollclip)">
                <text y={-k * l.s * 1.05} fontSize={l.s}>{word[i]}</text>
                <text y={(1 - k) * l.s * 1.05} fontSize={l.s}>{to![i]}</text>
              </g>
            ) : <text fontSize={l.s}>{word[i]}</text>}
          </g>
        );
      })}
    </g>
    <Flower x={p.flower.x} y={p.flower.y} r={p.flower.s} rot={rot} bloom={bloom} c={FL} />
    <g fill={fill} style={{ fontFamily: CJK, fontWeight: 750, letterSpacing: "-0.03em" }}>
      <text x={p.label.x} y={p.label.y} fontSize={p.label.s} transform={`rotate(${p.label.r ?? 0} ${p.label.x} ${p.label.y})`}>City Park</text>
      <text x={p.date.x} y={p.date.y} fontSize={p.date.s} transform={`rotate(${p.date.r ?? 0} ${p.date.x} ${p.date.y})`}>June 12</text>
    </g>
  </g>
);

const Scene = ({ t, adv, advTo }: { t: number; adv: number[]; advTo: number[] }) => {
  const rot = 14 * t + 60 * seg(t, 0, 2.1, out) + 200 * seg(t, 9.05, 12.1, inOut);

  // ---------- 0–8.4 poster, then two crops that lose something ----------
  const A = () => {
    const b = boardA(t), c = cropAt(t);
    const p = place(b, adv);
    const o = seg(t, 0.75, 1.95, inOut), pull = seg(t, 0, 1.95, Easing.bezier(0.45, 0.02, 0.12, 1));
    p.flower = { x: mix(960, p.flower.x, o), y: mix(540, p.flower.y, o), s: zoom(4600, p.flower.s, pull) };
    p.letters = p.letters.map((l, i) => ({ ...l, y: l.y + 1000 * (1 - seg(t, 1.35 + i * 0.06, 2.1 + i * 0.06)) }));
    const small = 500 * (1 - seg(t, 1.9, 2.5));
    p.date.y += small; p.label.y += small;
    const x0 = b.cx - b.w / 2, y0 = b.cy - b.h / 2;
    const kept = keptAt(t), k0 = cam(t);
    const poster = <><rect x={x0} y={y0} width={b.w} height={b.h} fill={C.pink} /><Pieces p={p} adv={adv} fill={C.ink} rot={rot} bloom={0.2 + 0.8 * seg(t, 0.2, 1.9)} /></>;
    const cut = (id: string, x: number, y: number, w: number, h: number, t0: number, dir: number, on: boolean) => {
      if (!on || w < 1 || h < 1) return null;
      const f = Math.max(0, t - t0), fall = 1500 * f * f, cx = x + w / 2, cy = y + h / 2;
      if (fall > 1300) return null;
      return (
        <g key={id} transform={`translate(${dir * 150 * f} ${fall}) rotate(${dir * 26 * f} ${cx} ${cy})`}>
          <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
          <g clipPath={`url(#${id})`}>{poster}</g>
        </g>
      );
    };
    const moving = t > 2.6;
    return (
      <g>
        <rect width={W} height={H} fill={C.white} />
        <g transform={`translate(960 540) scale(${k0.z}) translate(${-k0.x} ${-k0.y})`}>
        <Flank rect={kept} left="Poster" right="done" p={span(t, 3.0, 4.15)} size={150} fill={C.ink} />
        <Flank rect={kept} left="Crop to" right="square" p={span(t, 4.05, 4.95)} size={136} fill={C.ink} />
        <Flank rect={kept} left="Crop to" right="tall" p={span(t, 6.1, 6.92)} size={136} fill={C.ink} />
        <Drop x={960} edge={kept.cy + kept.h / 2} p={span(t, 4.85, 5.95, 0.6)} size={148} fill={C.tomato}>Date gone</Drop>
        <clipPath id="leftof"><rect x={-2000} y={-500} width={2000 + kept.cx - kept.w / 2} height={2000} /></clipPath>
        <g clipPath="url(#leftof)" fill={C.tomato} style={{ fontFamily: CJK, fontWeight: 900, letterSpacing: "-0.03em" }}>
          {t > 6.9 && ["Title", "cut off"].map((w, i) => <text key={w} x={mix(kept.cx - kept.w / 2 + 500, kept.cx - kept.w / 2 - 36, span(t, 6.95 + i * 0.1, 7.92))} y={385 + i * 150} textAnchor="end" fontSize={142}>{w}</text>)}
        </g>
        <clipPath id="kept"><rect x={kept.cx - kept.w / 2} y={kept.cy - kept.h / 2} width={kept.w} height={kept.h} /></clipPath>
        <g clipPath="url(#kept)">{poster}</g>
        {t < 5.8 && cut("cb", x0, y0 + b.h - c.b, b.w, c.b, 4.5, 1, true)}
        {t > 6.15 && cut("cl", x0, y0, c.s, b.h, 6.5, -1, true)}
        {t > 6.15 && cut("cr", x0 + b.w - c.s, y0, c.s, b.h, 6.56, 1, true)}
        {moving && <Handles rect={kept} color={C.tomato} p={seg(t, 3.1, 3.5) * (1 - seg(t, 7.7, 7.92))} />}
        </g>
      </g>
    );
  };

  // ---------- 8–12 the control, full size; press; the poster comes apart ----------
  const press = seg(t, 8.9, 9.0, out) * (1 - seg(t, 9.04, 9.3));
  const Turn = () => {
    const from = seen(T_TURN, keptAt(T_TURN)), m = seg(t, T_TURN, 8.6, inOut), y = 540, grow = seg(t, 9.05, 9.6, inOut);
    const w = mix(1200, 2200, grow) * (1 - 0.05 * press), h = mix(330, 1300, grow) * (1 - 0.05 * press);
    const sq: Rect = { cx: 960, cy: 540, w: 720, h: 720 }, home = place(sq, adv);
    const e = (i: number) => seg(t, 9.25 + i * 0.05, 10.25 + i * 0.05), k = (i: number) => seg(t, 11.3 + i * 0.03, 12.0 + i * 0.015, inOut);
    const dr = t - 9.3;
    // letters, date and label sit at equal angles on one ellipse, so they can turn without touching
    const ring = (slot: number, size: number, em: number, r: number): P => {
      const a = ((slot * 360) / 7 - 90 + 15 * dr) * (Math.PI / 180);
      return { x: 960 + 690 * Math.cos(a) - (em * size) / 2, y: 540 + 365 * Math.sin(a) + 0.36 * size, s: size, r };
    };
    const free = (from: P, i: number, h0: P): P => {
      const s = ring([6, 1, 2, 3, 5][i], 390, adv[i], [-14, 10, -10, 12, 9][i] + dr * (i % 2 ? 12 : -12));
      return mixP(mixP(from, s, e(i)), h0, k(i));
    };
    const core: P = { x: 960, y: 640, s: 1 };
    const c0 = cam(T_TURN), old = place(boardA(T_TURN), adv);
    const scr = (q: P): P => ({ x: 960 + (q.x - c0.x) * c0.z, y: 540 + (q.y - c0.y) * c0.z, s: q.s * c0.z });
    const pill: Rect = { cx: mix(from.cx, 960, m), cy: mix(from.cy, 540, m), w: mix(from.w, w, m), h: mix(from.h, h, m) };
    const fl0 = mixP(scr(old.flower), { x: 960 - 415 * (1 - 0.05 * press), y, s: 112 * (1 - 0.05 * press) }, m);
    const p: Poster = {
      letters: home.letters.map((l, i) => free(core, i, l)),
      flower: mixP(mixP(fl0, { x: 960, y: 540, s: 262 }, seg(t, 9.05, 9.8, inOut)), home.flower, k(1)),
      date: mixP(mixP({ ...core, r: 0 }, ring(4, 120, 3.9, -5), e(3)), home.date, k(3)),
      label: mixP(mixP({ ...core, r: 0 }, ring(0, 96, 4.6, 4), e(2)), home.label, k(2)),
    };
    const r = seg(t, 11.55, 12.05, inOut), on = t > 9.2;
    const col = interpolateColors(r, [0.35, 0.8], [C.pink, C.ink]);
    const cw = mix(W + 200, 720, r), ch = mix(H + 200, 720, r);
    return (
      <g>
        {t < 9.65 && <rect width={W} height={H} fill={C.white} />}
        <clipPath id="pill"><rect x={pill.cx - pill.w / 2} y={pill.cy - pill.h / 2} width={pill.w} height={pill.h} rx={mix(165, 0, grow) * m} /></clipPath>
        <rect x={pill.cx - pill.w / 2} y={pill.cy - pill.h / 2} width={pill.w} height={pill.h} rx={mix(165, 0, grow) * m} fill={interpolateColors(m, [0.15, 0.6], [C.pink, C.ink])} />
        {m < 1 && <g clipPath="url(#pill)" fill={C.ink} style={{ fontFamily: LATIN, fontWeight: 800 }}>{old.letters.map((q, i) => { const a = scr(q); return <text key={i} x={a.x} y={a.y - 900 * m} fontSize={a.s}>{"Flora"[i]}</text>; })}</g>}
        {t > 8.4 && (!on || grow < 1) ? (
          <g style={{ fontFamily: CJK, fontWeight: 800, letterSpacing: "-0.01em" }} fill={C.pink} clipPath="url(#pill)">
            <text x={960 - 245 + 2000 * seg(t, 9.05, 9.4, leave)} y={y + 75 + 330 * (1 - seg(t, 8.42, 8.9))} fontSize={212}>Reflow</text>
          </g>
        ) : null}
        <rect x={960 - 360 * r} y={540 - 360 * r} width={720 * r} height={720 * r} fill={C.pink} />
        <clipPath id="free"><rect x={960 - cw / 2} y={540 - ch / 2} width={cw} height={ch} /></clipPath>
        <g clipPath="url(#free)">
          {on ? <Pieces p={p} adv={adv} fill={col} rot={rot} /> : <g clipPath="url(#pill)"><Flower x={fl0.x} y={fl0.y} r={fl0.s} rot={rot} c={FL} /></g>}
        </g>
        {t < 9.6 && <Pointer x={mix(1800, 1240, seg(t, 8.35, 8.85, inOut)) + 900 * seg(t, 9.15, 9.55, leave)} y={mix(1200, 590, seg(t, 8.35, 8.85, inOut))} size={190} press={press} fill={C.tomato} />}
      </g>
    );
  };

  // ---------- 12–20 drag to any size, post it, close ----------
  const B = () => {
    const b = boardB(t), p = place(b, adv);
    const end = seg(t, 18.0, 18.75, inOut);
    if (end > 0) {
      const s = 350, tw = advTo.reduce((a, c) => a + c, 0) * s, fr = 170, total = fr * 2 + 44 + tw, x0 = 960 - total / 2;
      let x = x0 + fr * 2 + 44, xo = x;
      const word = seg(t, 18.75, 19.2);
      p.letters = p.letters.map((l, i) => { const to = { x: mix(xo, x, word), y: 540 + 0.36 * s, s, r: 0 }; x += advTo[i] * s; xo += adv[i] * s; return mixP(l, to, end); });
      const dive = Math.sin(Math.PI * end);
      p.flower = { ...mixP(p.flower, { x: x0 + fr, y: 540, s: fr }, end), s: mix(p.flower.s, fr, end) + 200 * dive };
      const off = 700 * seg(t, 18.0, 18.45, leave);
      p.date.y += off; p.label.y += off;
    }
    const up = seg(t, 15.9, 16.4, inOut), ph = seg(t, 16.0, 16.65, inOut), ph2 = seg(t, 16.25, 16.95);
    const cx2 = mix(2300, 1230, ph2), like = seg(t, 17.25, 17.5);
    const pair: Rect = { cx: 960, cy: 540, w: 1030, h: 940 };
    const corner = { x: b.cx + b.w / 2, y: b.cy + b.h / 2 };
    const pin = seg(t, 12.3, 12.85), pout = seg(t, 15.4, 15.85, leave);
    const sq: Rect = { cx: cx2, cy: 505, w: 462, h: 462 };
    const post = place(sq, adv);
    return (
      <g>
        <rect width={W} height={H} fill={C.ink} />
        <Flank rect={b} left="1:1" right="date fits" p={span(t, 12.05, 13.15)} size={126} fill={C.pink} />
        <Flank rect={b} left="16:9" right="title fits" p={span(t, 13.4, 14.65)} size={80} gap={36} fill={C.pink} />
        <Flank rect={b} left="9:16" right="all fits" p={span(t, 14.95, 16.0)} size={170} fill={C.pink} />
        <rect y={mix(H, 0, up)} width={W} height={H + 10} fill={C.tomato} />
        {ph2 > 0 && <Flank rect={pair} left="Ready" right="to post" p={span(t, 16.55, 18.2, 0.6)} size={112} gap={44} fill={C.ink} />}
        {ph2 > 0 && t < 18.8 && (
          <Phone cx={cx2} cy={540} w={462} h={940}>
            <g style={{ fontFamily: CJK, fontWeight: 700 }} fill={C.ink}>
              <Flower x={cx2 - 178} y={225} r={34} rot={rot} c={FL} />
              <text x={cx2 - 130} y={238} fontSize={36}>City Park</text>
            </g>
            <clipPath id="post"><rect x={sq.cx - 231} y={sq.cy - 231} width={462} height={462} /></clipPath>
            <g clipPath="url(#post)"><rect x={sq.cx - 231} y={sq.cy - 231} width={462} height={462} fill={C.pink} /><Pieces p={post} adv={adv} fill={C.ink} rot={rot} /></g>
            <path transform={`translate(${cx2 - 176} 796) scale(${1.15 + 0.35 * Math.sin(Math.PI * like)})`} d="M0 24 C -34 0 -30 -26 -13 -26 C -5 -26 0 -19 0 -15 C 0 -19 5 -26 13 -26 C 30 -26 34 0 0 24 Z" fill={like > 0.02 ? C.tomato : "none"} stroke={like > 0.02 ? C.tomato : C.ink} strokeWidth={5} />
            <g style={{ fontFamily: CJK, fontWeight: 700 }} fill={C.ink}><text x={cx2 - 126} y={809} fontSize={36}>{like > 0.3 ? "1,205" : "1,204"}</text><text x={cx2 - 206} y={880} fontSize={34}>June 12, all in bloom</text></g>
          </Phone>
        )}
        {ph > 0 && t < 18.8 && <Phone cx={t > 17 ? 690 : b.cx} cy={540} w={Math.min(b.w, t > 17 ? 462 : 999)} h={t > 17 ? 940 : b.h + 119 * ph} screen={C.pink} />}
        <clipPath id="b"><rect x={b.cx - b.w / 2} y={b.cy - b.h / 2} width={b.w} height={b.h} /></clipPath>
        <clipPath id="rollclip"><rect x={-60} y={-350 * 0.86} width={420} height={350 * 1.02} /></clipPath>
        <g clipPath="url(#b)"><rect x={b.cx - b.w / 2} y={b.cy - b.h / 2} width={b.w} height={b.h} fill={C.pink} />
          <Pieces p={p} adv={adv} fill={C.ink} rot={rot} to="Pluck" roll={(i) => seg(t, 18.75 + i * 0.05, 19.2 + i * 0.05)} />
        </g>
        <Handles rect={b} color={C.tomato} p={seg(t, 12.0, 12.35) * (1 - seg(t, 15.7, 15.95))} />
        {pin > 0 && pout < 1 && <Pointer x={mix(1900, corner.x - 6, pin) + 700 * pout} y={mix(1200, corner.y - 6, pin) + 500 * pout} size={130} press={t > 12.9 && t < 15.3 ? 0.6 : 0} fill={C.tomato} />}
      </g>
    );
  };

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {t < T_TURN && A()}
      {t >= T_TURN && t < 12.05 && Turn()}
      {t >= 12.05 && B()}
    </svg>
  );
};

const HITS: [number, string, number][] = [[2.05, "click", 0.3], [4.5, "click", 0.55], [6.5, "click", 0.55], [8.95, "click", 1], [7.95, "air", 0.5], [9.05, "air", 0.8], [13.0, "click", 0.35], [14.5, "click", 0.35], [15.95, "air", 0.5], [17.25, "click", 0.4], [18.0, "air", 0.6]];
export const PluckFilm = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const adv = useAdvances("Flora", 800, TR), advTo = useAdvances("Pluck", 800, TR);
  return (
    <AbsoluteFill style={{ background: C.pink }}>
      {adv && advTo && <Scene t={f / fps} adv={adv} advTo={advTo} />}
      <Audio src={staticFile("pluck/score.wav")} volume={(n) => Math.min(1, (20 * fps - n) / (0.9 * fps))} />
      {HITS.map(([at, n, v], i) => <Sequence key={i} from={Math.round(at * fps)} durationInFrames={90}><Audio src={staticFile(`pluck/${n}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
