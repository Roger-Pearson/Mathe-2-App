import { describe, expect, it } from 'vitest'
import { questions } from '@/data/questions'
import type { QuestionKind, TopicId } from '@/types/learning'
import { answerState, pickQuestions, roundLengths } from '../questions'

describe('pickQuestions', () => {
  it('wechselt zwischen den Themen ab', () => {
    const picked = pickQuestions(questions, { topics: ['integrals', 'odes'], limit: 4 })
    expect(picked.map(({ topic }) => topic)).toEqual(['integrals', 'odes', 'integrals', 'odes'])
  })

  it('filtert nach Aufgabentyp', () => {
    const picked = pickQuestions(questions, { topics: ['integrals'], kind: 'find_error' })
    expect(picked.length).toBeGreaterThan(0)
    expect(picked.every(({ kind }) => kind === 'find_error')).toBe(true)
  })

  it('ist ohne Thema leer', () => {
    expect(pickQuestions(questions, { topics: [] })).toEqual([])
  })
})

describe('roundLengths', () => {
  it.each([
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [3, 1, 2, 3],
    [4, 2, 3, 4],
    [9, 3, 5, 9],
    [36, 3, 5, 10],
  ])('teilt %i Aufgaben in %i, %i und %i', (available, short, normal, long) => {
    expect(roundLengths(available)).toEqual({ short, normal, long })
  })

  const topics: TopicId[] = ['integrals', 'series', 'odes', 'eigenvalues']
  const kinds: (QuestionKind | undefined)[] = [
    undefined,
    'single_correct_path',
    'quick_choice',
    'find_error',
  ]
  it.each(topics.flatMap((topic) => kinds.map((kind) => ({ topic, kind }))))(
    'stuft $topic mit Typ $kind dreifach ab',
    ({ topic, kind }) => {
      const { short, normal, long } = roundLengths(
        pickQuestions(questions, { topics: [topic], kind }).length,
      )
      expect(short).toBeGreaterThan(0)
      expect(normal).toBeGreaterThan(short)
      expect(long).toBeGreaterThan(normal)
    },
  )
})

describe('answerState', () => {
  const right = { label: 'A', isCorrect: true, steps: [] }
  const wrong = { label: 'B', isCorrect: false, steps: [] }

  it('verrät vor dem Bestätigen nichts', () => {
    expect(answerState(right, undefined, false)).toBe('idle')
    expect(answerState(wrong, 'B', false)).toBe('selected')
  })

  it('löst nach dem Bestätigen auf', () => {
    expect(answerState(right, 'B', true)).toBe('correct')
    expect(answerState(wrong, 'B', true)).toBe('wrong')
    expect(answerState(wrong, 'A', true)).toBe('other')
  })
})
