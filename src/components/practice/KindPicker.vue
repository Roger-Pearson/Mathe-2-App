<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { QuestionKind } from '@/types/learning'

type KindChoice = QuestionKind | 'all'

export default defineComponent({
  name: 'KindPicker',
  props: {
    modelValue: { type: String as PropType<KindChoice>, required: true },
  },
  emits: {
    'update:modelValue': (kind: KindChoice) => !!kind,
  },
  data() {
    return {
      kinds: [
        { value: 'all', label: 'Gemischt' },
        { value: 'single_correct_path', label: 'Lösungsweg' },
        { value: 'find_error', label: 'Fehler finden' },
        { value: 'quick_choice', label: 'Schnellfrage' },
      ] as { value: KindChoice; label: string }[],
    }
  },
})
</script>

<template>
  <div role="group" aria-label="Aufgabentyp" class="flex flex-wrap gap-2">
    <button
      v-for="kind in kinds"
      :key="kind.value"
      type="button"
      :aria-pressed="kind.value === modelValue"
      class="min-h-11 rounded-full px-4 font-semibold transition duration-200 ease-spring active:scale-95"
      :class="kind.value === modelValue ? 'bg-chalk text-ink' : 'bg-surface text-muted'"
      @click="$emit('update:modelValue', kind.value)"
    >
      {{ kind.label }}
    </button>
  </div>
</template>
