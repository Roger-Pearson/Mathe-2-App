<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { CurveShape } from '@/types/learning'
import { sampleCurve, toAreaPath, toLinePath } from '@/utils/curves'

/** Der Lernpfad als Funktionsgraph. Die Fläche unter der Kurve wächst mit dem Fortschritt. */
export default defineComponent({
  name: 'PathCurve',
  props: {
    shape: { type: String as PropType<CurveShape>, required: true },
    height: { type: Number, required: true },
    /** Erreichte Position auf der Kurve, 0 bis 1 */
    progress: { type: Number, required: true },
  },
  computed: {
    fullPath(): string {
      return toLinePath(sampleCurve(this.shape, this.height))
    },
    donePath(): string {
      return toLinePath(sampleCurve(this.shape, this.height, 0, this.progress))
    },
    areaPath(): string {
      return toAreaPath(sampleCurve(this.shape, this.height, 0, this.progress))
    },
  },
})
</script>

<template>
  <svg
    class="absolute inset-0 size-full"
    :viewBox="`0 0 100 ${height}`"
    preserveAspectRatio="none"
    fill="none"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path
      :d="`M50 0V${height}`"
      stroke="var(--line)"
      stroke-width="2"
      vector-effect="non-scaling-stroke"
    />
    <path :d="areaPath" fill="var(--topic)" fill-opacity=".28" />
    <path :d="fullPath" stroke="var(--line)" stroke-width="10" vector-effect="non-scaling-stroke" />
    <path
      :d="donePath"
      stroke="var(--topic)"
      stroke-width="10"
      vector-effect="non-scaling-stroke"
    />
  </svg>
</template>
