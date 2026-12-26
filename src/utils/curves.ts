import type { CurveShape } from '@/types/learning'

export interface Point {
  x: number
  y: number
}

export const CURVE_AXIS = 50

/** Auslenkung (−1 bis 1) an der Position t (0 bis 1) entlang des Lernpfads. */
const shapes: Record<CurveShape, (t: number) => number> = {
  sine: (t) => Math.sin(t * Math.PI * 3.2 + 0.5),
  steps: (t) => Math.tanh(4 * Math.sin(t * Math.PI * 4 + 0.6)),
  damped: (t) => Math.exp(-0.9 * t) * Math.cos(t * Math.PI * 4),
  beats: (t) => 0.7 * Math.sin(t * Math.PI * 4) + 0.4 * Math.sin(t * Math.PI * 7 + 1),
}

/** Punkt der Kurve, x in Prozent der Breite, y in Pixeln. */
export function curvePoint(shape: CurveShape, t: number, height: number, amplitude = 26): Point {
  return { x: CURVE_AXIS + amplitude * shapes[shape](t), y: t * height }
}

export function sampleCurve(
  shape: CurveShape,
  height: number,
  from = 0,
  to = 1,
  count = 90,
): Point[] {
  return Array.from({ length: count + 1 }, (_, i) =>
    curvePoint(shape, from + ((to - from) * i) / count, height),
  )
}

export function toLinePath(points: Point[]): string {
  return points.map(({ x, y }, i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ')
}

/** Fläche zwischen Kurve und Achse, also das Integral des bisherigen Fortschritts. */
export function toAreaPath(points: Point[]): string {
  const first = points[0]
  const last = points[points.length - 1]
  if (!first || !last) return ''
  return `${toLinePath(points)} L${CURVE_AXIS} ${last.y.toFixed(2)} L${CURVE_AXIS} ${first.y.toFixed(2)} Z`
}
