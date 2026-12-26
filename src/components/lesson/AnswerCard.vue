<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import AnswerBadge from './AnswerBadge.vue'
import MathFormula from '@/components/math/MathFormula.vue'
import MathText from '@/components/math/MathText.vue'
import type { AnswerOption, AnswerState, QuestionKind } from '@/types/learning'

const cardClasses: Record<AnswerState, string> = {
  idle: 'border-line bg-surface active:scale-[0.98]',
  selected: 'border-topic bg-raised',
  correct: 'border-correct bg-surface',
  wrong: 'border-wrong bg-surface animate-shake',
  other: 'border-line bg-ground',
}

const labelClasses: Record<AnswerState, string> = {
  idle: 'bg-raised text-chalk',
  selected: 'bg-topic text-ink',
  correct: 'bg-correct text-ink',
  wrong: 'bg-wrong text-ink',
  other: 'bg-raised text-muted',
}

export default defineComponent({
  name: 'AnswerCard',
  components: { AnswerBadge, MathFormula, MathText },
  props: {
    option: { type: Object as PropType<AnswerOption>, required: true },
    state: { type: String as PropType<AnswerState>, required: true },
    kind: { type: String as PropType<QuestionKind>, required: true },
    /** Vom Nutzer gewählt: Die Erklärung steht dann schon im Feedback-Panel. */
    selected: { type: Boolean, default: false },
  },
  emits: ['select'],
  computed: {
    revealed(): boolean {
      return this.state !== 'idle' && this.state !== 'selected'
    },
    cardClass(): string {
      return cardClasses[this.state]
    },
    labelClass(): string {
      return labelClasses[this.state]
    },
  },
})
</script>

<template>
  <button
    type="button"
    :aria-pressed="selected"
    :aria-disabled="revealed"
    class="flex w-full min-w-0 items-start gap-3 rounded-3xl border-2 p-3 text-left transition duration-200 ease-spring"
    :class="cardClass"
    @click="$emit('select')"
  >
    <span
      class="grid size-9 shrink-0 place-items-center rounded-full text-lg font-extrabold transition-colors"
      :class="labelClass"
    >
      {{ option.label }}
    </span>
    <span class="flex min-w-0 flex-1 flex-col gap-1.5">
      <AnswerBadge :state="state" :kind="kind" class="self-start" />
      <MathFormula v-for="step in option.steps" :key="step" :latex="step" />
      <MathText
        v-if="revealed && !selected && option.explanation"
        :text="option.explanation"
        class="animate-rise leading-snug text-muted"
      />
    </span>
  </button>
</template>
