<script lang="ts">
import { mapStores } from 'pinia'
import { defineComponent } from 'vue'
import AppBackdrop from '@/components/layout/AppBackdrop.vue'
import AnswerList from '@/components/lesson/AnswerList.vue'
import DisplaySheet from '@/components/lesson/DisplaySheet.vue'
import FeedbackPanel from '@/components/lesson/FeedbackPanel.vue'
import LeaveSheet from '@/components/lesson/LeaveSheet.vue'
import LessonFooter from '@/components/lesson/LessonFooter.vue'
import LessonHeader from '@/components/lesson/LessonHeader.vue'
import QuestionPrompt from '@/components/lesson/QuestionPrompt.vue'
import { useLessonStore } from '@/stores/lesson'
import { useProfileStore } from '@/stores/profile'
import type { Question } from '@/types/learning'

export default defineComponent({
  name: 'LessonView',
  components: {
    AppBackdrop,
    AnswerList,
    DisplaySheet,
    FeedbackPanel,
    LeaveSheet,
    LessonFooter,
    LessonHeader,
    QuestionPrompt,
  },
  provide() {
    return { formulaZoom: () => this.formulaZoom }
  },
  data() {
    return { formulaZoom: 1, openSheet: null as 'leave' | 'display' | null }
  },
  computed: {
    ...mapStores(useLessonStore, useProfileStore),
    question(): Question {
      return this.lessonStore.current!
    },
    topicClass(): string {
      return `topic-${this.profileStore.topicById(this.question.topic).color}`
    },
    isCorrect(): boolean {
      return !!this.lessonStore.selectedOption?.isCorrect
    },
    feedbackText(): string {
      return this.lessonStore.selectedOption?.explanation ?? ''
    },
  },
  methods: {
    requestLeave() {
      if (this.lessonStore.checkedCount) this.openSheet = 'leave'
      else this.leave()
    },
    leave() {
      this.$router.push({ name: 'home' })
    },
    next() {
      if (this.lessonStore.isLast) {
        this.lessonStore.finish()
        this.$router.replace({ name: 'reward' })
        return
      }
      this.lessonStore.next()
      this.scrollToTop()
    },
    back() {
      this.lessonStore.previous()
      this.scrollToTop()
    },
    scrollToTop() {
      window.scrollTo({ top: 0 })
    },
  },
})
</script>

<template>
  <div class="relative isolate flex min-h-dvh flex-col" :class="topicClass">
    <AppBackdrop />
    <LessonHeader
      :position="lessonStore.index + 1"
      :completed="lessonStore.checkedCount"
      :total="lessonStore.questions.length"
      @leave="requestLeave"
      @settings="openSheet = 'display'"
    />

    <main class="mx-auto w-full max-w-2xl flex-1 overflow-x-clip px-4 pt-3 pb-14">
      <div :key="question.slug" class="flex animate-slide-in flex-col gap-5">
        <QuestionPrompt :question="question" />
        <AnswerList
          :question="question"
          :selected="lessonStore.selectedOption?.label"
          :checked="lessonStore.isChecked"
          @select="lessonStore.select"
        />
      </div>
    </main>

    <footer class="sticky bottom-0 z-20">
      <FeedbackPanel
        v-if="lessonStore.isChecked"
        :key="question.slug"
        :correct="isCorrect"
        :text="feedbackText"
        :is-last="lessonStore.isLast"
        @next="next"
      />
      <LessonFooter
        v-else
        class="pb-safe bg-ground"
        :can-confirm="!!lessonStore.selectedOption"
        :can-go-back="lessonStore.index > 0"
        @confirm="lessonStore.check"
        @back="back"
      />
    </footer>

    <LeaveSheet
      :class="topicClass"
      :open="openSheet === 'leave'"
      @stay="openSheet = null"
      @leave="leave"
    />
    <DisplaySheet
      v-model:zoom="formulaZoom"
      :class="topicClass"
      :open="openSheet === 'display'"
      @close="openSheet = null"
    />
  </div>
</template>
