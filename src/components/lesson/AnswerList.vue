<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import AnswerCard from './AnswerCard.vue'
import type { AnswerOption, AnswerState, Question } from '@/types/learning'
import { answerState } from '@/utils/questions'

export default defineComponent({
  name: 'AnswerList',
  components: { AnswerCard },
  props: {
    question: { type: Object as PropType<Question>, required: true },
    selected: { type: String, default: undefined },
    checked: { type: Boolean, default: false },
  },
  emits: {
    select: (label: string) => !!label,
  },
  watch: {
    checked: {
      flush: 'post',
      handler(isChecked: boolean) {
        if (isChecked) this.showCorrectAnswer()
      },
    },
  },
  methods: {
    /** Holt die richtige Antwort ins Bild, falls sie unter dem Feedback-Panel liegt. */
    showCorrectAnswer() {
      const index = this.question.options.findIndex(({ isCorrect }) => isCorrect)
      const item = (this.$refs.list as HTMLElement).children[index]
      item?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' })
    },
    stateOf(option: AnswerOption): AnswerState {
      return answerState(option, this.selected, this.checked)
    },
    select(option: AnswerOption) {
      if (!this.checked) this.$emit('select', option.label)
    },
  },
})
</script>

<template>
  <ul ref="list" class="flex flex-col gap-2.5" aria-label="Antworten">
    <li v-for="option in question.options" :key="option.label" class="scroll-mt-24 scroll-mb-64">
      <AnswerCard
        :option="option"
        :state="stateOf(option)"
        :selected="option.label === selected"
        :kind="question.kind"
        @select="select(option)"
      />
    </li>
  </ul>
</template>
