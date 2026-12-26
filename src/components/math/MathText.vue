<script lang="ts">
import { defineComponent } from 'vue'
import { renderLatex, splitMathText } from '@/utils/math'

/** Fließtext mit Inline-Formeln: „Der Faktor $\tfrac{1}{2}$ fehlt.“ */
export default defineComponent({
  name: 'MathText',
  props: {
    text: { type: String, required: true },
  },
  computed: {
    segments() {
      return splitMathText(this.text).map((segment) => ({
        ...segment,
        html: segment.type === 'math' ? renderLatex(segment.value) : '',
      }))
    },
  },
})
</script>

<template>
  <span>
    <template v-for="(segment, index) in segments" :key="index">
      <!-- eslint-disable-next-line vue/no-v-html -->
      <span v-if="segment.type === 'math'" class="text-[0.9em]" v-html="segment.html" />
      <template v-else>{{ segment.value }}</template>
    </template>
  </span>
</template>
