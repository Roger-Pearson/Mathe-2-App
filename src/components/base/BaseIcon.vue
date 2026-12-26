<script lang="ts">
import { defineComponent, type PropType } from 'vue'

const paths = {
  'arrow-left': 'M19 12H5m6-6-6 6 6 6',
  'arrow-right': 'M5 12h14m-6-6 6 6-6 6',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  close: 'M6 6l12 12M18 6 6 18',
  sliders: 'M4 7h9m5 0h2M4 17h2m5 0h9M15.5 4.5v5M8.5 14.5v5',
  bulb: 'M9 17.5h6M10 21h4M8 14a6 6 0 1 1 8 0c-.8.8-1 1.600-1 3.500H9c0-1.900-.2-2.700-1-3.500Z',
  curve: 'M3 17c4 0 4-10 9-10s5 10 9 10',
  practice:
    'M4 7h3c5 0 5 10 10 10h3m-3-3 3 3-3 3M4 17h3c1.700 0 2.800-1.100 3.700-2.500M13.300 9.500C14.200 8.100 15.300 7 17 7h3m-3-3 3 3-3 3',
  cards:
    'M9 4h9a2 2 0 0 1 2 2v11M6 8h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z',
  logout: 'M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15.5 8l4 4-4 4M19 12H10',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.500 20.500c.8-3.700 3.800-5.500 7.500-5.500s6.700 1.800 7.500 5.500',
  star: 'm12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.8L12 3.500Z',
  eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Zm9.500 2.800a2.800 2.800 0 1 0 0-5.600 2.800 2.800 0 0 0 0 5.600Z',
} as const

export type IconName = keyof typeof paths

export default defineComponent({
  name: 'BaseIcon',
  props: {
    name: { type: String as PropType<IconName>, required: true },
  },
  computed: {
    path(): string {
      return paths[this.name]
    },
  },
})
</script>

<template>
  <svg
    class="size-6 shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="path" />
  </svg>
</template>
