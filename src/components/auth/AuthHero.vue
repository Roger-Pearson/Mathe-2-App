<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import IntiMascot from '@/components/mascot/IntiMascot.vue'
import WordMark from '@/components/layout/WordMark.vue'
import type { MascotMood } from '@/types/learning'

export default defineComponent({
  name: 'AuthHero',
  components: { IntiMascot, WordMark },
  props: {
    title: { type: String, required: true },
    mood: { type: String as PropType<MascotMood>, default: 'happy' },
  },
})
</script>

<template>
  <div class="relative isolate overflow-hidden bg-topic text-ink">
    <svg
      class="absolute inset-x-0 bottom-0 -z-10 h-3/5 w-full"
      viewBox="0 0 400 200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 150C70 150 90 40 170 40s110 120 180 120c30 0 50-8 70-20V200H0Z"
        fill="var(--color-pink)"
      />
      <path
        d="M0 150C70 150 90 40 170 40s110 120 180 120c30 0 50-8 70-20"
        fill="none"
        stroke="var(--color-ink)"
        stroke-width="5"
        vector-effect="non-scaling-stroke"
      />
    </svg>
    <div class="pt-safe flex h-full flex-col px-6 md:p-12">
      <WordMark />
      <h1 class="mt-5 max-w-[11ch] text-4xl leading-[1.02] font-extrabold md:mt-10 md:text-6xl">
        {{ title }}
      </h1>
    </div>
    <IntiMascot
      :mood="mood"
      class="absolute right-4 -bottom-6 h-52 animate-bob md:right-16 md:bottom-4 md:h-96"
    />
  </div>
</template>
