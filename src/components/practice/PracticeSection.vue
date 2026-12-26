<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'PracticeSection',
  props: {
    title: { type: String, required: true },
  },
})
</script>

<template>
  <section>
    <h2 class="mb-3 text-xl font-bold">{{ title }}</h2>
    <slot />
  </section>
</template>
