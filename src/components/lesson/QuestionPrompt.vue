<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import MathFormula from '@/components/math/MathFormula.vue'
import MathText from '@/components/math/MathText.vue'
import type { Question } from '@/types/learning'

export default defineComponent({
  name: 'QuestionPrompt',
  components: { BaseIcon, MathFormula, MathText },
  props: {
    question: { type: Object as PropType<Question>, required: true },
  },
  data() {
    return { hintOpen: false }
  },
})
</script>

<template>
  <section>
    <h1 class="text-2xl leading-tight font-bold"><MathText :text="question.prompt" /></h1>
    <MathFormula
      v-if="question.promptLatex"
      :latex="question.promptLatex"
      class="mt-4 text-center text-2xl"
    />
    <div v-if="question.hint" class="mt-3">
      <p v-if="hintOpen" class="flex animate-rise gap-2 text-topic">
        <BaseIcon name="bulb" />
        <MathText :text="question.hint" />
      </p>
      <button
        v-else
        type="button"
        class="flex min-h-11 items-center gap-2 rounded-full pr-3 font-semibold text-topic"
        @click="hintOpen = true"
      >
        <BaseIcon name="bulb" />
        Tipp zeigen
      </button>
    </div>
  </section>
</template>
