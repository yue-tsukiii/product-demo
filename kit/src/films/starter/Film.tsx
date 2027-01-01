import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { CJK, Finger, Flank, Rect } from "../../lib/parts";
import { inOut, leave, mix, seg, span, track } from "../../lib/time";

// The smallest film that follows the rules: one object, one track, three flat colours, every beat carried.
// Copy this folder to start. Replace the card with the product's own object.
export const STARTER_SECONDS = 6;
const C = { ground: "#2438FF", card: "#FFFFFF", hot: "#FFD21F", ink: "#0B0F3D" };

export const StarterFilm = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // The object from first frame to last.
  const card: Rect = track(t, { cx: 960, cy: 540, w: 3300, h: 3300 }, [
    { at: 0, dur: 1.4, to: { w: 640, h: 640 } }, // pull back from a detail larger than the frame
    { at: 2.6, dur: 0.7, to: { w: 1120, h: 320 } }, // it becomes the button
    { at: 4.0, dur: 0.6, to: { w: 2400, h: 1400 } }, // pressed, it becomes the next ground
  ]);
  const isButton = seg(t, 2.6, 3.1, inOut);
  const tip = { x: mix(1500, 1180, seg(t, 3.2, 3.8)), y: mix(1400, 600, seg(t, 3.2, 3.8)) + 900 * seg(t, 4.15, 4.55, leave) };
  const press = seg(t, 3.85, 3.95) * (1 - seg(t, 4.0, 4.2));
  const mark = mix(mix(card.w * 0.28, 100, isButton), 230, seg(t, 4.1, 4.8, inOut));

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>
        <rect width={1920} height={1080} fill={C.ground} />
        <Flank rect={card} left="One" right="thing" p={span(t, 1.1, 2.75)} size={190} fill={C.hot} />
        <g transform={`translate(${card.cx} ${card.cy}) scale(${1 - 0.05 * press})`}>
          <rect x={-card.w / 2} y={-card.h / 2} width={card.w} height={card.h} rx={mix(40, 160, isButton)} fill={C.card} />
          <circle cx={mix(0, -380, isButton) * (1 - seg(t, 4.05, 4.7, inOut))} r={mark} fill={C.hot} />
          {t > 3 && <text x={-240 + 2200 * seg(t, 4.0, 4.4, leave)} y={56} fontSize={160} fill={C.ink} opacity={seg(t, 3.0, 3.2)} style={{ fontFamily: CJK, fontWeight: 800, letterSpacing: "-0.03em" }}>Start</text>}
        </g>
        {t > 3.2 && t < 4.6 && <Finger x={tip.x} y={tip.y} press={press} />}
        {t > 4.6 && <text x={960} y={960 + 300 * (1 - seg(t, 4.6, 5.2))} fontSize={150} textAnchor="middle" fill={C.ink} style={{ fontFamily: CJK, fontWeight: 800, letterSpacing: "-0.03em" }}>Make it yours</text>}
      </svg>
    </AbsoluteFill>
  );
};
