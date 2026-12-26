<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import MathFormula from '@/components/math/MathFormula.vue'
import type { FormulaCardData, TopicColor } from '@/types/learning'

/** Kleine Karte in der Sammlung. Noch nicht gesammelte Karten sind nur umrissen. */
export default defineComponent({
  name: 'FormulaCardTile',
  components: { MathFormula },
  props: {
    card: { type: Object as PropType<FormulaCardData>, required: true },
    color: { type: String as PropType<TopicColor>, required: true },
  },
  emits: ['open'],
})
</script>

<template>
  <button
    v-if="card.collected"
    type="button"
    lang="de"
    class="flex h-44 w-full min-w-0 flex-col justify-between rounded-3xl bg-topic p-4 text-left text-ink transition duration-200 ease-spring active:scale-95"
    :class="`topic-${color}`"
    @click="$emit('open')"
  >
    <span class="text-lg leading-tight font-bold hyphens-auto">{{ card.title }}</span>
    <MathFormula :latex="card.latex" :min-scale="0.4" class="pointer-events-none" />
  </button>
  <div
    v-else
    lang="de"
    class="flex h-44 min-w-0 flex-col justify-between rounded-3xl border-2 border-dashed border-line p-4 text-muted"
    :class="`topic-${color}`"
  >
    <span class="text-lg leading-tight font-bold hyphens-auto">{{ card.title }}</span>
    <span class="sr-only">Noch nicht gesammelt</span>
  </div>
</template>
