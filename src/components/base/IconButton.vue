<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import BaseIcon, { type IconName } from './BaseIcon.vue'

export default defineComponent({
  name: 'IconButton',
  components: { BaseIcon },
  props: {
    icon: { type: String as PropType<IconName>, required: true },
    /** Wird vorgelesen, da der Button keinen sichtbaren Text hat */
    label: { type: String, required: true },
  },
})
</script>

<template>
  <button
    type="button"
    :aria-label="label"
    class="grid size-11 shrink-0 place-items-center rounded-full transition duration-200 ease-spring hover:bg-chalk/10 active:scale-90"
  >
    <BaseIcon :name="icon" />
  </button>
</template>
