<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'ProgressBar',
  props: {
    value: { type: Number, required: true },
    max: { type: Number, required: true },
    label: { type: String, required: true },
  },
  computed: {
    percent(): number {
      if (this.max <= 0) return 0
      return Math.min(100, Math.max(0, (this.value / this.max) * 100))
    },
  },
})
</script>

<template>
  <div
    role="progressbar"
    :aria-label="label"
    :aria-valuenow="value"
    aria-valuemin="0"
    :aria-valuemax="max"
    class="h-3 overflow-hidden rounded-full bg-chalk/15"
  >
    <div
      class="h-full rounded-full bg-topic transition-[width] duration-500 ease-spring"
      :style="{ width: `${percent}%` }"
    />
  </div>
</template>
