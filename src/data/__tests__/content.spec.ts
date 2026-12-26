import { describe, expect, it } from 'vitest'
import { renderLatex, splitMathText } from '@/utils/math'
import { createFormulaCards } from '../formulaCards'
import { createWeek } from '../profile'
import { questions } from '../questions'

function inlineMath(text = ''): string[] {
  return splitMathText(text)
    .filter(({ type }) => type === 'math')
    .map(({ value }) => value)
}

describe('Dummy-Aufgaben', () => {
  it.each(questions)('$slug ist vollständig und setzbar', (question) => {
    expect(question.options).toHaveLength(4)
    expect(question.options.filter(({ isCorrect }) => isCorrect)).toHaveLength(1)
    for (const option of question.options) {
      expect(option.isCorrect || !!option.explanation).toBe(true)
    }

    const formulas = [
      question.promptLatex ?? '',
      ...inlineMath(question.prompt),
      ...inlineMath(question.hint),
      ...question.options.flatMap(({ steps, explanation }) => [
        ...steps,
        ...inlineMath(explanation),
      ]),
    ]
    for (const latex of formulas) expect(renderLatex(latex)).not.toContain('katex-error')
  })

  it('hat eindeutige Slugs', () => {
    expect(new Set(questions.map(({ slug }) => slug)).size).toBe(questions.length)
  })
})

describe('Formelkarten', () => {
  it.each(createFormulaCards())('$title ist setzbar', ({ latex, usage }) => {
    for (const formula of [latex, ...inlineMath(usage)]) {
      expect(renderLatex(formula)).not.toContain('katex-error')
    }
  })
})

describe('createWeek', () => {
  it('beginnt die Woche am Montag', () => {
    const sunday = createWeek(new Date(2026, 11, 27))
    expect(sunday[6]).toMatchObject({ label: 'So', isToday: true, done: false })
    expect(sunday.filter(({ done }) => done)).toHaveLength(6)
  })
})
