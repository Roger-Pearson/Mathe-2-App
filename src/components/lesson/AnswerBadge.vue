<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import type { AnswerState, QuestionKind } from '@/types/learning'

/** Marke an der gewählten und an der richtigen Antwort. */
export default defineComponent({
  name: 'AnswerBadge',
  components: { BaseIcon },
  props: {
    state: { type: String as PropType<AnswerState>, required: true },
    kind: { type: String as PropType<QuestionKind>, required: true },
  },
  computed: {
    isFindError(): boolean {
      return this.kind === 'find_error'
    },
    text(): string {
      if (this.state === 'correct') return this.isFindError ? 'Hier ist der Fehler' : 'Korrekt'
      return this.isFindError ? 'Nicht hier' : 'Fehler'
    },
    visible(): boolean {
      return this.state === 'correct' || this.state === 'wrong'
    },
    stateClass(): string {
      return this.state === 'correct' ? 'bg-correct' : 'bg-wrong'
    },
  },
})
</script>

<template>
  <span
    v-if="visible"
    class="inline-flex animate-pop items-center gap-1 rounded-full py-1 pr-3 pl-2 text-sm font-bold text-ink"
    :class="stateClass"
  >
    <BaseIcon :name="state === 'correct' ? 'check' : 'close'" class="!size-4" />
    {{ text }}
  </span>
</template>
