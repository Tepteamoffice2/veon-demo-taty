// Needle layouts for the marking guide. A simplified front view, not a manufacturer's drawing.
export type Shape = "RL" | "RS" | "MG" | "RM";
export type Gauge = "08" | "10" | "12";
export const MAX = 13;
export const gauges: Record<Gauge, { mm: string; r: number }> = { "08": { mm: "0,25", r: 0.8 }, "10": { mm: "0,30", r: 0.9 }, "12": { mm: "0,35", r: 1 } };
export const counts: Record<Shape, number[]> = { RL: [1, 3, 5, 7, 9, 11], RS: [3, 5, 7, 9], MG: [5, 7, 9, 11, 13], RM: [5, 7, 9, 11, 13] };
export const allCounts = [1, 3, 5, 7, 9, 11, 13];
export const shapes: Record<Shape, { name: string; text: string }> = {
  RL: { name: "round liner", text: "Голки зібрані щільним колом. Для контуру." },
  RS: { name: "round shader", text: "Коло вільніше, ніж у RL. Для зафарбовування." },
  MG: { name: "magnum", text: "Голки стоять у два ряди. Для великих площ." },
  RM: { name: "round magnum", text: "Два ряди з вигнутим краєм. Для м’яких переходів." },
};
type P = [number, number];
const ring = (n: number, R: number): P[] => Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [R * Math.cos(a), R * Math.sin(a)]; });
const fit = (n: number, gap: number) => gap / (2 * Math.sin(Math.PI / n));

export function layout(shape: Shape, n: number): P[] {
  if (shape === "RL" || shape === "RS") {
    const g = shape === "RL" ? 2.12 : 2.9;
    if (n === 1) return [[0, 0]];
    if (n <= 5) return ring(n, fit(n, g));
    if (n === 11) return [...ring(3, fit(3, g)), ...ring(8, fit(3, g) + g)];
    return [[0, 0], ...ring(n - 1, Math.max(g, fit(n - 1, g)))];
  }
  const top = Math.ceil(n / 2);
  const row = (k: number, y: number): P[] => Array.from({ length: k }, (_, i) => { const x = (i - (k - 1) / 2) * 2.2; return [x, y + (shape === "RM" ? 0.055 * x * x - 0.8 : 0)]; });
  const h = shape === "RM" ? 1.3 : 0.98; // the curve brings the outer needles closer
  return [...row(top, -h), ...row(n - top, h)];
}
export const place = (shape: Shape, n: number, gauge: Gauge) => {
  const pts = layout(shape, n), r = gauges[gauge].r;
  return Array.from({ length: MAX }, (_, i) => {
    const p = pts[i];
    return p ? `transform:translate(${(p[0] * r).toFixed(3)}px,${(p[1] * r).toFixed(3)}px) scale(${r});opacity:1` : "transform:translate(0px,0px) scale(.2);opacity:0";
  });
};
export const code = (g: Gauge, n: number, s: Shape) => `${g}${String(n).padStart(2, "0")}${s}`;
export const plural = (n: number) => (n === 1 ? "1 голка" : n === 3 ? "3 голки" : `${n} голок`);
