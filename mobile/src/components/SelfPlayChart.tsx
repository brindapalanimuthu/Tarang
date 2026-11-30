import Svg, { Line, Polyline } from "react-native-svg";
import { C } from "../theme";

type Row = { caught_early: number; sneaky: number; false_alarm: number };

export default function SelfPlayChart({ log, width }: { log: Row[]; width: number }) {
  const H = 200, P = 24, n = log.length;
  if (n < 2) return null;
  const X = (i: number) => P + (i * (width - 2 * P)) / (n - 1);
  const Y = (v: number) => H - P - v * (H - 2 * P);
  const pts = (k: keyof Row) => log.map((r, i) => `${X(i)},${Y(r[k])}`).join(" ");
  const line = (k: keyof Row, color: string) => (
    <Polyline points={pts(k)} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
  );
  return (
    <Svg width={width} height={H}>
      <Line x1={P} y1={H - P} x2={width - P} y2={H - P} stroke={C.line} strokeWidth={2} />
      <Line x1={P} y1={P} x2={P} y2={H - P} stroke={C.line} strokeWidth={2} />
      {line("false_alarm", C.mute)}
      {line("caught_early", C.ok)}
      {line("sneaky", C.bad)}
    </Svg>
  );
}