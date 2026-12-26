import { describe, expect, it } from 'vitest'
import { renderLatex, splitMathText } from '../math'

describe('splitMathText', () => {
  it('trennt Text und Formeln', () => {
    expect(splitMathText('Mit $u$ rechnen')).toEqual([
      { type: 'text', value: 'Mit ' },
      { type: 'math', value: 'u' },
      { type: 'text', value: ' rechnen' },
    ])
  })

  it('erkennt eine Formel am Textanfang', () => {
    expect(splitMathText('$e^0$ ist 1')[0]).toEqual({ type: 'math', value: 'e^0' })
  })
})

describe('renderLatex', () => {
  it('wirft bei ungültigem LaTeX nicht', () => {
    expect(renderLatex('\\frac{1')).toContain('katex-error')
  })

  it('übernimmt kein HTML aus der Eingabe', () => {
    expect(renderLatex('\\text{<img src=x>}')).not.toContain('<img')
  })
})
