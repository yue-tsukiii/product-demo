import { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender } from "remotion";
import "@fontsource-variable/inter";
import "./fonts.css";
import { mix } from "./time";

export const LATIN = "'Inter Variable', Inter, sans-serif";
export const CJK = "'Inter Variable','Heavy CJK','Noto Sans SC','Source Han Sans SC','PingFang SC','Microsoft YaHei',sans-serif";

/** Block rendering until the face is ready, then return each glyph's advance in em. */
export const useAdvances = (word: string, weight: number, tracking = 0) => {
  const [adv, set] = useState<number[] | null>(null);
  const [h] = useState(() => delayRender("font " + word));
  useEffect(() => {
    Promise.all([document.fonts.load(`${weight} 100px 'Inter Variable'`, word), document.fonts.load("100px 'Heavy CJK'", "字")]).then(() => {
      const c = document.createElement("canvas").getContext("2d")!;
      c.font = `${weight} 1000px 'Inter Variable'`;
      set([...word].map((g) => c.measureText(g).width / 1000 + tracking));
      continueRender(h);
    }).catch(cancelRender);
  }, []);
  return adv;
};

export type Rect = { cx: number; cy: number; w: number; h: number };

/** Two words that slide out from behind an object and hug it. Draw this BEFORE the object. p: 0 hidden, 1 out. */
export const Flank = ({ rect, left, right, p, pr = p, size = 116, fill, gap = 56, font = CJK }: { rect: Rect; left: string; right: string; p: number; pr?: number; size?: number; fill: string; gap?: number; font?: string }) => {
  const y = rect.cy + size * 0.36;
  const s = { fontFamily: font, fontWeight: 800, fontSize: size, letterSpacing: "-0.02em" } as const;
  const id = `flank-${left}-${right}`;
  return (
    <g fill={fill} clipPath={`url(#${id})`}>
      <clipPath id={id}><rect x={-4000} y={-4000} width={4000 + rect.cx - rect.w / 2} height={9000} /><rect x={rect.cx + rect.w / 2} y={-4000} width={5000} height={9000} /></clipPath>
      {p > 0.001 && <text x={mix(rect.cx + rect.w / 2 - 20, rect.cx - rect.w / 2 - gap, p)} y={y} textAnchor="end" style={s}>{left}</text>}
      {pr > 0.001 && <text x={mix(rect.cx - rect.w / 2 + 20, rect.cx + rect.w / 2 + gap, pr)} y={y} textAnchor="start" style={s}>{right}</text>}
    </g>
  );
};

/** A word that drops out from under an edge, into the space something left behind. */
export const Drop = ({ x, edge, p, size, fill, children }: { x: number; edge: number; p: number; size: number; fill: string; children: React.ReactNode }) => {
  const id = "drop" + Math.round(edge);
  return p <= 0.001 ? null : (
    <g>
      <clipPath id={id}><rect x={0} y={edge} width={1920} height={size * 1.6} /></clipPath>
      <g clipPath={`url(#${id})`}><text x={x} y={edge + size * 1.08 - size * 1.3 * (1 - p)} textAnchor="middle" fontSize={size} fill={fill} style={{ fontFamily: CJK, fontWeight: 900, letterSpacing: "-0.03em" }}>{children}</text></g>
    </g>
  );
};

/** Selection outline with four handles, constant thickness whatever the object's size. */
export const Handles = ({ rect, color, p = 1 }: { rect: Rect; color: string; p?: number }) => {
  if (p <= 0.001) return null;
  const x = rect.cx - rect.w / 2, y = rect.cy - rect.h / 2, s = 26 * p;
  return (
    <g opacity={Math.min(1, p * 2)}>
      <rect x={x} y={y} width={rect.w} height={rect.h} fill="none" stroke={color} strokeWidth={5} />
      {[[x, y], [x + rect.w, y], [x, y + rect.h], [x + rect.w, y + rect.h]].map(([a, b], i) => (
        <rect key={i} x={a - s / 2} y={b - s / 2} width={s} height={s} rx={5} fill="#fff" stroke={color} strokeWidth={5} />
      ))}
    </g>
  );
};

/** A large pointer. x,y is the tip. Sized to be read on a phone. */
export const Pointer = ({ x, y, size = 110, press = 0, fill = "#111" }: { x: number; y: number; size?: number; press?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${(size / 100) * (1 - 0.14 * press)})`}>
    <path d="M0 0 L0 82 L22 63 L37 98 L54 91 L39 57 L68 55 Z" fill={fill} stroke="#fff" strokeWidth={7} strokeLinejoin="round" />
  </g>
);

/** A flat finger for touch screens. x,y is the fingertip. */
export const Finger = ({ x, y, press = 0, fill = "#FF6233", nail = "#FFB59E", angle = -26, w = 130 }: { x: number; y: number; press?: number; fill?: string; nail?: string; angle?: number; w?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${1 - 0.07 * press})`}>
    <rect x={-w / 2} y={-w * 0.35} width={w} height={1500} rx={w / 2} fill={fill} />
    <rect x={-w * 0.27} y={-w * 0.22} width={w * 0.54} height={w * 0.62} rx={w * 0.27} fill={nail} />
  </g>
);

export const Phone = ({ cx, cy, w, h, screen = "#fff", children }: { cx: number; cy: number; w: number; h: number; screen?: string; children?: React.ReactNode }) => (
  <g>
    <rect x={cx - w / 2 - 14} y={cy - h / 2 - 14} width={w + 28} height={h + 28} rx={82} fill="#120509" />
    <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={68} fill={screen} />
    {children}
  </g>
);
