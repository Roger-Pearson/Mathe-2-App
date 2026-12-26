import { defineStore } from 'pinia'
import { questions as allQuestions } from '@/data/questions'
import { useProfileStore } from '@/stores/profile'
import { pickQuestions } from '@/utils/questions'
import type {
  AnswerOption,
  FormulaCardData,
  Question,
  RoundFilter,
  TopicId,
} from '@/types/learning'

const POINTS_PER_CORRECT = 10
const POINTS_FOR_FINISHING = 5

export interface RoundResult {
  topicId: TopicId
  correct: number
  total: number
  points: number
  card: FormulaCardData | null
}

/** Zustand der laufenden Übungsrunde, nur für die Bedienbarkeit der UI. */
export const useLessonStore = defineStore('lesson', {
  state: () => ({
    lessonId: null as string | null,
    questions: [] as Question[],
    index: 0,
    /** Gewähltes Label pro Aufgabe */
    selections: {} as Record<string, string>,
    /** Bereits bestätigte Aufgaben */
    checked: {} as Record<string, boolean>,
    result: null as RoundResult | null,
  }),
  getters: {
    current: (state): Question | undefined => state.questions[state.index],
    selectedOption(): AnswerOption | undefined {
      const question = this.current
      return question?.options.find(({ label }) => label === this.selections[question.slug])
    },
    isChecked(): boolean {
      return !!this.current && !!this.checked[this.current.slug]
    },
    checkedCount: (state): number => Object.keys(state.checked).length,
    correctCount: (state): number =>
      state.questions.filter(
        ({ slug, options }) =>
          state.checked[slug] &&
          options.find(({ label }) => label === state.selections[slug])?.isCorrect,
      ).length,
    isLast: (state): boolean => state.index === state.questions.length - 1,
  },
  actions: {
    start(filter: RoundFilter, lessonId: string | null = null) {
      this.$reset()
      this.lessonId = lessonId
      this.questions = pickQuestions(allQuestions, filter)
    },
    select(label: string) {
      if (this.current && !this.isChecked) this.selections[this.current.slug] = label
    },
    check() {
      if (this.current && this.selectedOption) this.checked[this.current.slug] = true
    },
    previous() {
      if (this.index > 0) this.index--
    },
    next() {
      if (!this.isLast) this.index++
    },
    finish() {
      const topicId = this.current?.topic
      if (!topicId || this.result) return
      const correct = this.correctCount
      const points = correct * POINTS_PER_CORRECT + POINTS_FOR_FINISHING
      const card = useProfileStore().completeRound(topicId, this.lessonId, points)
      this.result = { topicId, correct, total: this.questions.length, points, card }
    },
  },
})
