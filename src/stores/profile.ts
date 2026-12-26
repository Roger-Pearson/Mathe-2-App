import { defineStore } from 'pinia'
import { createFormulaCards } from '@/data/formulaCards'
import { createWeek } from '@/data/profile'
import { createTopics } from '@/data/topics'
import type { FormulaCardData, Topic, TopicId } from '@/types/learning'

/** Dummy-Zustand im Speicher. Ein Reload setzt alles zurück. */
export const useProfileStore = defineStore('profile', {
  state: () => ({
    name: 'Alex',
    dailyGoal: 10,
    streak: 6,
    points: 340,
    activeTopicId: 'integrals' as TopicId,
    topics: createTopics(),
    cards: createFormulaCards(),
    week: createWeek(),
  }),
  getters: {
    activeTopic: (state): Topic => state.topics.find(({ id }) => id === state.activeTopicId)!,
    todayDone: (state): boolean => state.week.some(({ isToday, done }) => isToday && done),
  },
  actions: {
    topicById(id: TopicId): Topic {
      return this.topics.find((topic) => topic.id === id)!
    },
    /** Verbucht eine beendete Runde und gibt die neu gesammelte Karte zurück. */
    completeRound(
      topicId: TopicId,
      lessonId: string | null,
      points: number,
    ): FormulaCardData | null {
      this.points += points
      if (!this.todayDone) {
        this.streak++
        const today = this.week.find(({ isToday }) => isToday)
        if (today) today.done = true
      }

      const topic = this.topicById(topicId)
      if (topic.lessons[topic.completedLessons]?.id === lessonId) topic.completedLessons++

      const card = this.cards.find((entry) => entry.topic === topicId && !entry.collected)
      if (card) card.collected = true
      return card ?? null
    },
  },
})
