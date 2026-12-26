<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import type { LessonStatus } from '@/types/learning'

const statusLabels: Record<LessonStatus, string> = {
  done: 'erledigt',
  current: 'als Nächstes dran',
  open: 'noch offen',
}

export default defineComponent({
  name: 'PathNode',
  components: { BaseIcon },
  props: {
    title: { type: String, required: true },
    number: { type: Number, required: true },
    status: { type: String as PropType<LessonStatus>, required: true },
    /** Seite, auf der neben der Kurve Platz für den Titel ist */
    labelSide: { type: String as PropType<'left' | 'right'>, default: 'right' },
  },
  emits: ['open'],
  computed: {
    circleClass(): string {
      return {
        done: 'bg-topic text-ink',
        current: 'bg-chalk text-ink',
        open: 'border-4 border-line bg-ground text-muted',
      }[this.status]
    },
    statusLabel(): string {
      return statusLabels[this.status]
    },
  },
})
</script>

<template>
  <button
    type="button"
    class="group absolute size-16 -translate-1/2 rounded-full"
    :aria-label="`${title}, ${statusLabel}`"
    @click="$emit('open')"
  >
    <span
      v-if="status === 'current'"
      class="absolute inset-0 animate-pulse-ring rounded-full bg-chalk"
    />
    <span
      class="relative grid size-full place-items-center rounded-full text-2xl font-extrabold transition duration-200 ease-spring group-active:scale-90"
      :class="circleClass"
    >
      <BaseIcon v-if="status === 'done'" name="check" class="!size-7" />
      <template v-else>{{ number }}</template>
    </span>
    <span
      class="absolute top-1/2 w-max max-w-40 -translate-y-1/2 text-lg leading-tight font-semibold hyphens-auto"
      :class="[
        labelSide === 'right' ? 'left-full ml-2 text-left' : 'right-full mr-2 text-right',
        status === 'open' ? 'text-muted' : 'text-chalk',
      ]"
    >
      <span class="rounded-lg bg-ground/85 box-decoration-clone px-1.5 py-0.5">{{ title }}</span>
    </span>
  </button>
</template>
