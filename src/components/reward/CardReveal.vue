<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import FormulaCard from './FormulaCard.vue'
import type { FormulaCardData } from '@/types/learning'

/** Verdeckte Karte, die sich beim Antippen umdreht. */
export default defineComponent({
  name: 'CardReveal',
  components: { FormulaCard },
  props: {
    card: { type: Object as PropType<FormulaCardData>, required: true },
  },
  data() {
    return { revealed: false }
  },
})
</script>

<template>
  <div class="min-h-52 perspective-distant">
    <FormulaCard v-if="revealed" :card="card" class="flip-in" />
    <button
      v-else
      type="button"
      class="card-back grid min-h-52 w-full place-items-center rounded-[1.75rem] bg-ink text-chalk transition-transform duration-200 ease-spring active:scale-95"
      @click="revealed = true"
    >
      <span class="rounded-full bg-chalk px-5 py-2.5 text-lg font-bold text-ink">
        Neue Formelkarte aufdecken
      </span>
    </button>
  </div>
</template>

<style scoped>
.card-back {
  background-image:
    linear-gradient(to right, rgb(255 255 255 / 0.1) 1px, transparent 1px),
    linear-gradient(to bottom, rgb(255 255 255 / 0.1) 1px, transparent 1px);
  background-size: 20px 20px;
  background-position: center;
}

.flip-in {
  animation: flip-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes flip-in {
  from {
    transform: rotateY(-90deg);
  }
}
</style>
