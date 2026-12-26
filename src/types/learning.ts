export type TopicId = 'integrals' | 'series' | 'odes' | 'eigenvalues'
export type TopicColor = 'blue' | 'violet' | 'orange' | 'pink'
export type CurveShape = 'sine' | 'steps' | 'damped' | 'beats'

/**
 * - `single_correct_path`: ganze Lösungswege vergleichen (entspricht schema/question.schema.json)
 * - `quick_choice`: kurzes Ergebnis auswählen
 * - `find_error`: die fehlerhafte Zeile einer Rechnung antippen (`isCorrect` markiert die gesuchte Zeile)
 */
export type QuestionKind = 'single_correct_path' | 'quick_choice' | 'find_error'

export interface AnswerOption {
  label: string
  isCorrect: boolean
  /** LaTeX, eine Zeile pro Rechenschritt */
  steps: string[]
  /** Text mit optionalem Inline-LaTeX zwischen $…$ */
  explanation?: string
}

export interface Question {
  slug: string
  topic: TopicId
  kind: QuestionKind
  title: string
  prompt: string
  promptLatex?: string
  hint?: string
  options: AnswerOption[]
}

export interface Lesson {
  id: string
  title: string
}

export interface Topic {
  id: TopicId
  title: string
  symbol: string
  color: TopicColor
  curve: CurveShape
  lessons: Lesson[]
  completedLessons: number
}

export interface FormulaCardData {
  id: string
  topic: TopicId
  title: string
  latex: string
  usage: string
  collected: boolean
}

export interface StreakDay {
  label: string
  name: string
  done: boolean
  isToday: boolean
}

/** `other`: nach dem Bestätigen, weder gewählt noch richtig */
export type AnswerState = 'idle' | 'selected' | 'correct' | 'wrong' | 'other'
export type MascotMood = 'happy' | 'wow' | 'oops' | 'sleepy'
export type LessonStatus = 'done' | 'current' | 'open'

export type RoundLength = 'short' | 'normal' | 'long'

export interface RoundFilter {
  topics: TopicId[]
  kind?: QuestionKind
  limit?: number
}
