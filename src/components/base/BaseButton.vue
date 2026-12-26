<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'

type Variant = 'topic' | 'chalk' | 'ink' | 'quiet'

const variantClasses: Record<Variant, string> = {
  topic: 'bg-topic text-ink',
  chalk: 'bg-chalk text-ink',
  ink: 'bg-ink text-chalk',
  quiet: 'border-2 border-chalk text-chalk hover:bg-chalk/10',
}

export default defineComponent({
  name: 'BaseButton',
  components: { RouterLink },
  props: {
    variant: { type: String as PropType<Variant>, default: 'topic' },
    type: { type: String as PropType<'button' | 'submit'>, default: 'button' },
    /** Ziel-Route. Ist sie gesetzt, wird ein Link gerendert. */
    to: { type: [String, Object] as PropType<RouteLocationRaw>, default: undefined },
    disabled: { type: Boolean, default: false },
  },
  computed: {
    variantClass(): string {
      return this.disabled
        ? 'bg-raised text-muted cursor-not-allowed'
        : variantClasses[this.variant]
    },
    tagProps(): Record<string, unknown> {
      return this.to ? { to: this.to } : { type: this.type, disabled: this.disabled }
    },
  },
})
</script>

<template>
  <component
    :is="to ? 'RouterLink' : 'button'"
    v-bind="tagProps"
    class="inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-6 text-lg font-bold transition duration-200 ease-spring not-disabled:active:scale-95"
    :class="variantClass"
  >
    <slot />
  </component>
</template>
