<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import MathText from '@/components/math/MathText.vue'
import type { Topic } from '@/types/learning'

export default defineComponent({
  name: 'TopicTile',
  components: { BaseIcon, MathText },
  props: {
    topic: { type: Object as PropType<Topic>, required: true },
    selected: { type: Boolean, default: false },
  },
  emits: ['toggle'],
})
</script>

<template>
  <button
    type="button"
    :aria-pressed="selected"
    lang="de"
    class="relative flex h-36 w-full min-w-0 flex-col justify-between overflow-hidden rounded-[1.75rem] p-4 text-left transition duration-200 ease-spring active:scale-95"
    :class="[`topic-${topic.color}`, selected ? 'bg-topic text-ink' : 'bg-surface text-chalk']"
    @click="$emit('toggle')"
  >
    <MathText
      :text="`$${topic.symbol}$`"
      class="text-4xl leading-none"
      :class="{ 'text-topic': !selected }"
      aria-hidden="true"
    />
    <span class="text-lg leading-tight font-bold break-words hyphens-auto">{{ topic.title }}</span>
    <span
      v-if="selected"
      class="absolute top-3 right-3 grid size-8 animate-pop place-items-center rounded-full bg-ink text-topic"
    >
      <BaseIcon name="check" class="!size-5" />
    </span>
  </button>
</template>
