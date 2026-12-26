<script lang="ts">
import { mapStores } from 'pinia'
import { defineComponent } from 'vue'
import StatPill from '@/components/layout/StatPill.vue'
import WordMark from '@/components/layout/WordMark.vue'
import LearningPath from '@/components/path/LearningPath.vue'
import NextLessonCard from '@/components/path/NextLessonCard.vue'
import TopicTabs from '@/components/path/TopicTabs.vue'
import { useLessonStore } from '@/stores/lesson'
import { useProfileStore } from '@/stores/profile'
import type { Lesson } from '@/types/learning'

/** Der Lernpfad soll täglich machbar bleiben, daher feste kurze Runden. */
const QUESTIONS_PER_LESSON = 5

export default defineComponent({
  name: 'HomeView',
  components: { LearningPath, NextLessonCard, StatPill, TopicTabs, WordMark },
  computed: {
    ...mapStores(useProfileStore, useLessonStore),
  },
  methods: {
    startLesson(lesson: Lesson) {
      this.lessonStore.start(
        { topics: [this.profileStore.activeTopicId], limit: QUESTIONS_PER_LESSON },
        lesson.id,
      )
      this.$router.push({ name: 'lesson' })
    },
  },
})
</script>

<template>
  <div class="px-4 pt-5" :class="`topic-${profileStore.activeTopic.color}`">
    <header class="mb-5 flex items-center justify-between px-1">
      <WordMark />
      <div class="flex gap-4">
        <StatPill
          icon="curve"
          :value="profileStore.streak"
          :label="`${profileStore.streak} Tage in Folge gelernt`"
        />
        <StatPill
          icon="star"
          :value="profileStore.points"
          :label="`${profileStore.points} Punkte`"
        />
      </div>
    </header>

    <TopicTabs v-model="profileStore.activeTopicId" :topics="profileStore.topics" />
    <NextLessonCard
      class="mt-3"
      :topic="profileStore.activeTopic"
      :today-done="profileStore.todayDone"
      @start="startLesson"
    />
    <LearningPath
      :key="profileStore.activeTopicId"
      class="mt-2 animate-rise"
      :topic="profileStore.activeTopic"
      @open="startLesson"
    />
  </div>
</template>
