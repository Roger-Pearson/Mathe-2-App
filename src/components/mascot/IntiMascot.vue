<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { MascotMood } from '@/types/learning'

interface Face {
  mouth: string
  /** Blickrichtung der Pupillen */
  look: [number, number]
}

const faces: Record<MascotMood, Face> = {
  happy: { mouth: 'M54 71q9 10 18 0', look: [2, 1] },
  wow: { mouth: 'M57 73a6 7 0 1 0 12 0a6 7 0 1 0 -12 0Z', look: [0, -3] },
  oops: { mouth: 'M54 76q5 -7 9 -2t9 -2', look: [-3, 3] },
  sleepy: { mouth: 'M58 74h10', look: [0, 0] },
}

/** Inti, das Integralzeichen. */
export default defineComponent({
  name: 'IntiMascot',
  props: {
    mood: { type: String as PropType<MascotMood>, default: 'happy' },
    color: { type: String, default: 'var(--color-chalk)' },
  },
  computed: {
    face(): Face {
      return faces[this.mood]
    },
  },
})
</script>

<template>
  <svg viewBox="0 0 126 176" fill="none" aria-hidden="true" stroke-linecap="round">
    <path
      d="M98 28C84 10 63 18 63 44v84c0 26-21 34-35 16"
      :stroke="color"
      stroke-width="34"
      stroke-linejoin="round"
    />
    <g v-if="mood === 'sleepy'" stroke="#0a1122" stroke-width="4">
      <path d="M41 51q8 7 16 0M69 51q8 7 16 0" />
    </g>
    <g v-else>
      <g fill="#fff" stroke="#0a1122" stroke-width="4">
        <circle cx="49" cy="49" r="14" />
        <circle cx="78" cy="49" r="14" />
      </g>
      <g fill="#0a1122" :transform="`translate(${face.look[0]} ${face.look[1]})`">
        <circle cx="50" cy="50" r="6.500" />
        <circle cx="77" cy="50" r="6.500" />
      </g>
    </g>

    <path
      :d="face.mouth"
      stroke="#0a1122"
      stroke-width="4"
      :fill="mood === 'wow' ? '#0a1122' : 'none'"
    />
  </svg>
</template>
