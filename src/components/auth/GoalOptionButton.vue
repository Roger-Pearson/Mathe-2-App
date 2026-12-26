<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { GoalOption } from '@/data/profile'

export default defineComponent({
  name: 'GoalOptionButton',
  props: {
    goal: { type: Object as PropType<GoalOption>, required: true },
  },
  emits: ['choose'],
})
</script>

<template>
  <button
    type="button"
    class="flex w-full items-center gap-5 rounded-[2rem] bg-topic p-5 text-left text-ink transition duration-200 ease-spring active:scale-[0.97]"
    @click="$emit('choose')"
  >
    <span class="w-16 shrink-0 text-center">
      <span class="block text-5xl leading-none font-extrabold tabular-nums">{{
        goal.minutes
      }}</span>
      <span class="text-sm font-semibold">Minuten</span>
    </span>
    <span class="min-w-0">
      <span class="block text-2xl font-bold">{{ goal.title }}</span>
      <span class="block leading-snug">{{ goal.description }}</span>
    </span>
  </button>
</template>
