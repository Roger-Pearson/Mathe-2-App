<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import ProgressBar from '@/components/base/ProgressBar.vue'
import type { Topic } from '@/types/learning'

export default defineComponent({
  name: 'TopicProgress',
  components: { ProgressBar },
  props: {
    topic: { type: Object as PropType<Topic>, required: true },
  },
})
</script>

<template>
  <div :class="`topic-${topic.color}`">
    <p class="mb-1.5 font-semibold">{{ topic.title }}</p>
    <ProgressBar
      :value="topic.completedLessons"
      :max="topic.lessons.length"
      :label="`Fortschritt ${topic.title}`"
    />
  </div>
</template>
