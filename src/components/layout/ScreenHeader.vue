<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'ScreenHeader',
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
  },
})
</script>

<template>
  <header class="px-5 pt-8 pb-6">
    <h1 class="text-4xl leading-none font-extrabold">{{ title }}</h1>
    <p v-if="subtitle" class="mt-2 text-lg text-muted">{{ subtitle }}</p>
  </header>
</template>
