<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import MathText from '@/components/math/MathText.vue'
import type { Topic, TopicId } from '@/types/learning'

export default defineComponent({
  name: 'TopicTabs',
  components: { MathText },
  props: {
    topics: { type: Array as PropType<Topic[]>, required: true },
    modelValue: { type: String as PropType<TopicId>, required: true },
  },
  emits: {
    'update:modelValue': (id: TopicId) => !!id,
  },
})
</script>

<template>
  <div role="group" aria-label="Thema wählen" class="flex gap-2">
    <button
      v-for="topic in topics"
      :key="topic.id"
      type="button"
      :aria-label="topic.title"
      :aria-pressed="topic.id === modelValue"
      class="grid h-14 min-w-0 place-items-center rounded-2xl text-2xl transition-all duration-300 ease-spring active:scale-95"
      :class="[
        `topic-${topic.color}`,
        topic.id === modelValue ? 'flex-[1.8] bg-topic text-ink' : 'flex-1 bg-surface text-topic',
      ]"
      @click="$emit('update:modelValue', topic.id)"
    >
      <MathText :text="`$${topic.symbol}$`" aria-hidden="true" />
    </button>
  </div>
</template>
