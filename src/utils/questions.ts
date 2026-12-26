import type {
  AnswerOption,
  AnswerState,
  Question,
  RoundFilter,
  RoundLength,
} from '@/types/learning'

/** Stellt eine Runde zusammen und wechselt dabei zwischen den gewählten Themen ab. */
export function pickQuestions(pool: Question[], { topics, kind, limit }: RoundFilter): Question[] {
  const perTopic = topics.map((topic) =>
    pool.filter((question) => question.topic === topic && (!kind || question.kind === kind)),
  )
  const longest = Math.max(0, ...perTopic.map(({ length }) => length))
  return Array.from({ length: longest }, (_, i) => perTopic.flatMap((list) => list[i] ?? []))
    .flat()
    .slice(0, limit)
}

/**
 * Aufgabenzahl pro Länge: normalerweise 3, 5 und 10. Gibt es weniger Aufgaben, rücken die
 * Stufen zusammen, bleiben aber ab drei verfügbaren Aufgaben immer verschieden.
 */
export function roundLengths(available: number): Record<RoundLength, number> {
  const long = Math.min(10, available)
  const normal = Math.min(5, Math.max(long - 1, Math.min(1, long)))
  const short = Math.min(3, Math.max(normal - 1, Math.min(1, normal)))
  return { short, normal, long }
}

export function answerState(
  option: AnswerOption,
  selectedLabel: string | undefined,
  checked: boolean,
): AnswerState {
  const isSelected = option.label === selectedLabel
  if (!checked) return isSelected ? 'selected' : 'idle'
  if (option.isCorrect) return 'correct'
  return isSelected ? 'wrong' : 'other'
}
