<script lang="ts">
import { mapStores } from 'pinia'
import { defineComponent } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import SegmentedControl from '@/components/base/SegmentedControl.vue'
import ScreenHeader from '@/components/layout/ScreenHeader.vue'
import KindPicker from '@/components/practice/KindPicker.vue'
import PracticeSection from '@/components/practice/PracticeSection.vue'
import TopicTile from '@/components/practice/TopicTile.vue'
import { questions } from '@/data/questions'
import { useLessonStore } from '@/stores/lesson'
import { useProfileStore } from '@/stores/profile'
import type { QuestionKind, RoundFilter, RoundLength, TopicId } from '@/types/learning'
import { pickQuestions, roundLengths } from '@/utils/questions'

export default defineComponent({
  name: 'PracticeView',
  components: {
    BaseButton,
    KindPicker,
    PracticeSection,
    ScreenHeader,
    SegmentedControl,
    TopicTile,
  },
  data() {
    return {
      topics: [useProfileStore().activeTopicId] as TopicId[],
      kind: 'all' as QuestionKind | 'all',
      length: 'normal' as RoundLength,
      lengthOptions: [
        { value: 'short', label: 'Kurz' },
        { value: 'normal', label: 'Normal' },
        { value: 'long', label: 'Lang' },
      ],
    }
  },
  computed: {
    ...mapStores(useProfileStore, useLessonStore),
    filter(): RoundFilter {
      return {
        topics: this.topics,
        kind: this.kind === 'all' ? undefined : this.kind,
      }
    },
    lengths(): Record<RoundLength, number> {
      return roundLengths(pickQuestions(questions, this.filter).length)
    },
    count(): number {
      return this.lengths[this.length]
    },
    startLabel(): string {
      if (!this.count) return 'Wähle ein Thema'
      return this.count === 1 ? '1 Aufgabe starten' : `${this.count} Aufgaben starten`
    },
  },
  methods: {
    toggleTopic(id: TopicId) {
      this.topics = this.topics.includes(id)
        ? this.topics.filter((topic) => topic !== id)
        : [...this.topics, id]
    },
    start() {
      this.lessonStore.start({ ...this.filter, limit: this.count })
      this.$router.push({ name: 'lesson' })
    },
  },
})
</script>

<template>
  <div>
    <ScreenHeader title="Worauf hast du Lust?" />
    <div class="flex flex-col gap-7 px-4">
      <div class="grid grid-cols-2 gap-3">
        <TopicTile
          v-for="topic in profileStore.topics"
          :key="topic.id"
          :topic="topic"
          :selected="topics.includes(topic.id)"
          @toggle="toggleTopic(topic.id)"
        />
      </div>
      <PracticeSection title="Art der Aufgaben"><KindPicker v-model="kind" /></PracticeSection>
      <PracticeSection title="Länge">
        <SegmentedControl
          label="Länge der Runde"
          :options="lengthOptions"
          :model-value="length"
          @update:model-value="length = $event as RoundLength"
        />
      </PracticeSection>
      <div
        class="pointer-events-none sticky bottom-0 z-10 -mx-4 -mb-28 bg-linear-to-t from-ground from-75% to-transparent px-4 pt-8 pb-28 md:mb-0 md:pb-6"
      >
        <BaseButton
          variant="chalk"
          class="pointer-events-auto w-full"
          :disabled="!count"
          @click="start"
        >
          {{ startLabel }}
        </BaseButton>
      </div>
    </div>
  </div>
</template>
