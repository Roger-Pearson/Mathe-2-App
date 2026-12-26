<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'ProfileStat',
  props: {
    value: { type: Number, required: true },
    label: { type: String, required: true },
  },
})
</script>

<template>
  <div>
    <p class="text-4xl leading-none font-extrabold tabular-nums">{{ value }}</p>
    <p class="mt-1 font-semibold">{{ label }}</p>
  </div>
</template>
