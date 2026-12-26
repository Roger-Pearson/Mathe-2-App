<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import BaseIcon, { type IconName } from '@/components/base/BaseIcon.vue'

export default defineComponent({
  name: 'StatPill',
  components: { BaseIcon },
  props: {
    icon: { type: String as PropType<IconName>, required: true },
    value: { type: Number, required: true },
    /** Ausgeschriebene Bedeutung für Screenreader */
    label: { type: String, required: true },
  },
})
</script>

<template>
  <span class="inline-flex items-center gap-1.5 text-lg font-bold tabular-nums">
    <BaseIcon :name="icon" class="!size-5" />
    <span aria-hidden="true">{{ value }}</span>
    <span class="sr-only">{{ label }}</span>
  </span>
</template>
