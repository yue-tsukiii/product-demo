// Flat, code-drawn, so it stays sharp when it fills the frame. r is the outer radius.
const petal = "M0 -8 C -21 -30 -27 -88 0 -100 C 27 -88 21 -30 0 -8 Z";
export const Flower = ({ x, y, r, rot = 0, bloom = 1, c }: { x: number; y: number; r: number; rot?: number; bloom?: number; c: { a: string; b: string; ink: string; dot: string } }) => {
  const N = 12;
  const ring = (k: number, off: number, fill: string, len: number) => [...Array(N)].map((_, i) => (
    <path key={k + "-" + i} d={petal} fill={fill} transform={`rotate(${off + (i * 360) / N}) scale(${len * (0.8 + 0.2 * bloom)} ${len * (0.55 + 0.45 * bloom)})`} />
  ));
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
      <g transform={`rotate(${rot})`}>{ring(0, 0, c.a, 1)}</g>
      <g transform={`rotate(${rot * 0.55})`}>{ring(1, 15, c.b, 0.7)}</g>
      <g transform={`rotate(${-rot * 0.8})`}>
        <circle r={25} fill={c.ink} />
        {[...Array(14)].map((_, i) => <circle key={i} r={1.9} cx={18.5 * Math.cos((i * Math.PI) / 7)} cy={18.5 * Math.sin((i * Math.PI) / 7)} fill={c.dot} />)}
        {[...Array(7)].map((_, i) => <circle key={"b" + i} r={1.7} cx={10 * Math.cos((i * 2 * Math.PI) / 7)} cy={10 * Math.sin((i * 2 * Math.PI) / 7)} fill={c.dot} />)}
      </g>
    </g>
  );
};
