<script lang="ts">
import { defineComponent, type PropType } from 'vue'

export interface SegmentOption {
  value: string | number
  label: string
}

export default defineComponent({
  name: 'SegmentedControl',
  props: {
    options: { type: Array as PropType<SegmentOption[]>, required: true },
    modelValue: { type: [String, Number], required: true },
    label: { type: String, required: true },
  },
  emits: {
    'update:modelValue': (value: string | number) => value !== undefined,
  },
  computed: {
    thumbStyle(): Record<string, string> {
      const index = this.options.findIndex(({ value }) => value === this.modelValue)
      return {
        width: `${100 / this.options.length}%`,
        transform: `translateX(${Math.max(index, 0) * 100}%)`,
      }
    },
  },
})
</script>

<template>
  <div role="group" :aria-label="label" class="rounded-full bg-surface p-1">
    <div class="relative flex">
      <span
        class="absolute inset-y-0 left-0 rounded-full bg-topic transition-transform duration-300 ease-spring"
        :style="thumbStyle"
        aria-hidden="true"
      />
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        :aria-pressed="option.value === modelValue"
        class="relative min-h-11 min-w-0 flex-1 rounded-full px-2 font-semibold transition-colors"
        :class="option.value === modelValue ? 'text-ink' : 'text-muted'"
        @click="$emit('update:modelValue', option.value)"
      >
        {{ option.label }}
      </button>
    </div>
  </div>
</template>
