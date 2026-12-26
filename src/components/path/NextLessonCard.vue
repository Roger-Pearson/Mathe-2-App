<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import IntiMascot from '@/components/mascot/IntiMascot.vue'
import type { Lesson, Topic } from '@/types/learning'

export default defineComponent({
  name: 'NextLessonCard',
  components: { BaseButton, BaseIcon, IntiMascot },
  props: {
    topic: { type: Object as PropType<Topic>, required: true },
    todayDone: { type: Boolean, default: false },
  },
  emits: {
    start: (lesson: Lesson) => !!lesson,
  },
  computed: {
    nextLesson(): Lesson {
      const { lessons, completedLessons } = this.topic
      return lessons[completedLessons] ?? lessons[lessons.length - 1]!
    },
  },
})
</script>

<template>
  <section class="relative overflow-hidden rounded-[2rem] bg-topic p-5 pr-28 text-ink">
    <h1 class="text-3xl leading-none font-extrabold break-words hyphens-auto">{{ topic.title }}</h1>
    <BaseButton variant="ink" class="relative z-10 mt-5 !px-5" @click="$emit('start', nextLesson)">
      {{ todayDone ? 'Noch eine Runde' : 'Heute üben' }}
      <BaseIcon name="arrow-right" />
    </BaseButton>
    <IntiMascot
      :mood="todayDone ? 'wow' : 'happy'"
      class="absolute -right-1 -bottom-6 h-40 animate-bob"
    />
  </section>
</template>
