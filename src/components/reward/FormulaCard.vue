<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import MathFormula from '@/components/math/MathFormula.vue'
import MathText from '@/components/math/MathText.vue'
import type { FormulaCardData } from '@/types/learning'

/** Große Ansicht einer Formelkarte. */
export default defineComponent({
  name: 'FormulaCard',
  components: { MathFormula, MathText },
  props: {
    card: { type: Object as PropType<FormulaCardData>, required: true },
    /** Ausblenden, wenn der Titel schon in der Umgebung steht */
    hideTitle: { type: Boolean, default: false },
  },
})
</script>

<template>
  <article
    class="flex min-h-52 flex-col justify-evenly gap-4 rounded-[1.75rem] bg-chalk p-5 text-ink"
  >
    <h3 v-if="!hideTitle" class="text-2xl font-extrabold">{{ card.title }}</h3>
    <MathFormula :latex="card.latex" class="text-center text-xl" />
    <MathText :text="card.usage" class="leading-snug" />
  </article>
</template>
