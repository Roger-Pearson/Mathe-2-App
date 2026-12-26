<script lang="ts">
import { defineComponent } from 'vue'
import IconButton from './IconButton.vue'

export default defineComponent({
  name: 'BaseSheet',
  components: { IconButton },
  // Teleport nimmt keine Attribute an, daher landen sie (z. B. `topic-pink`) am Overlay.
  inheritAttrs: false,
  props: {
    open: { type: Boolean, required: true },
    title: { type: String, required: true },
  },
  emits: ['close'],
  data() {
    return { previousFocus: null as HTMLElement | null }
  },
  watch: {
    open: {
      immediate: true,
      async handler(isOpen: boolean) {
        if (isOpen) {
          this.previousFocus = document.activeElement as HTMLElement | null
          await this.$nextTick()
          ;(this.$refs.panel as HTMLElement | undefined)?.focus()
        } else {
          this.previousFocus?.focus()
          this.previousFocus = null
        }
      },
    },
  },
  methods: {
    /** Hält den Tastaturfokus im geöffneten Sheet. */
    trapFocus(event: KeyboardEvent) {
      const panel = this.$refs.panel as HTMLElement
      const items = [
        ...panel.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input'),
      ]
      const first = items[0]
      const last = items[items.length - 1]
      const atStart = document.activeElement === first || document.activeElement === panel
      if (event.shiftKey && atStart) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    },
  },
})
</script>

<template>
  <Teleport to="body">
    <Transition name="sheet">
      <div
        v-if="open"
        v-bind="$attrs"
        class="fixed inset-0 z-50 flex items-end justify-center bg-ink/75 sm:items-center sm:p-6"
        @click.self="$emit('close')"
        @keydown.esc="$emit('close')"
        @keydown.tab="trapFocus"
      >
        <section
          ref="panel"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
          tabindex="-1"
          class="sheet-panel pb-safe max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-surface px-5 pt-4 outline-none sm:rounded-[2rem]"
        >
          <header class="mb-4 flex items-center justify-between gap-3">
            <h2 class="text-2xl font-bold">{{ title }}</h2>
            <IconButton icon="close" label="Schließen" class="-mr-2" @click="$emit('close')" />
          </header>
          <slot />
        </section>
      </div>
    </Transition>
  </Teleport>
</template>
