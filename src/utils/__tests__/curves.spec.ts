import { describe, expect, it } from 'vitest'
import type { CurveShape } from '@/types/learning'
import { curvePoint, sampleCurve, toAreaPath, toLinePath } from '../curves'

describe('curves', () => {
  it.each<CurveShape>(['sine', 'steps', 'damped', 'beats'])(
    '%s bleibt im sichtbaren Bereich',
    (shape) => {
      for (const { x } of sampleCurve(shape, 600)) {
        expect(x).toBeGreaterThan(15)
        expect(x).toBeLessThan(85)
      }
    },
  )

  it('bildet t auf die Höhe ab', () => {
    expect(curvePoint('sine', 0.5, 600).y).toBe(300)
  })

  it('schließt die Fläche an der Achse', () => {
    const points = [
      { x: 60, y: 0 },
      { x: 40, y: 10 },
    ]
    expect(toLinePath(points)).toBe('M60.00 0.00 L40.00 10.00')
    expect(toAreaPath(points)).toBe('M60.00 0.00 L40.00 10.00 L50 10.00 L50 0.00 Z')
    expect(toAreaPath([])).toBe('')
  })
})
