<script lang="ts">
import { defineComponent } from 'vue'
import IconButton from '@/components/base/IconButton.vue'
import ProgressBar from '@/components/base/ProgressBar.vue'

export default defineComponent({
  name: 'LessonHeader',
  components: { IconButton, ProgressBar },
  props: {
    /** Nummer der aktuellen Aufgabe, beginnend bei 1 */
    position: { type: Number, required: true },
    completed: { type: Number, required: true },
    total: { type: Number, required: true },
  },
  emits: ['leave', 'settings'],
})
</script>

<template>
  <header class="pt-safe sticky top-0 z-20 bg-ground pb-3">
    <div class="mx-auto flex max-w-2xl items-center gap-2 px-2">
      <IconButton icon="close" label="Runde verlassen" @click="$emit('leave')" />
      <ProgressBar
        class="min-w-0 flex-1"
        :value="completed"
        :max="total"
        label="Fortschritt der Runde"
      />
      <span class="ml-1 shrink-0 font-semibold text-muted tabular-nums">
        {{ position }} / {{ total }}
      </span>
      <IconButton icon="sliders" label="Darstellung anpassen" @click="$emit('settings')" />
    </div>
  </header>
</template>
