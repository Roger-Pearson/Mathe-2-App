<script lang="ts">
import { defineComponent } from 'vue'
import { renderLatex } from '@/utils/math'

/**
 * Setzt eine Formel mit KaTeX. Zu breite Formeln werden bis `minScale` verkleinert,
 * danach lassen sie sich seitlich scrollen. Die Seite selbst wird nie breiter.
 */
export default defineComponent({
  name: 'MathFormula',
  inject: {
    // Vue ruft Funktionen in `default` als Factory auf, daher die doppelte Funktion.
    /** Größer als 1: feste Vergrößerung ohne automatisches Verkleinern */
    formulaZoom: { default: () => () => 1 },
  },
  props: {
    latex: { type: String, required: true },
    minScale: { type: Number, default: 0.72 },
  },
  data() {
    return { fitScale: 1, observer: null as ResizeObserver | null }
  },
  computed: {
    html(): string {
      return renderLatex(this.latex, true)
    },
    zoom(): number {
      return (this.formulaZoom as () => number)()
    },
    scale(): number {
      return this.zoom > 1 ? this.zoom : this.fitScale
    },
  },
  watch: {
    latex: { handler: 'fit', flush: 'post' },
  },
  mounted() {
    this.fit()
    document.fonts?.ready.then(() => this.fit())
    if (typeof ResizeObserver === 'undefined') return
    this.observer = new ResizeObserver(() => this.fit())
    this.observer.observe(this.$el as HTMLElement)
  },
  beforeUnmount() {
    this.observer?.disconnect()
  },
  methods: {
    fit() {
      const content = this.$refs.content as HTMLElement | undefined
      if (!content?.offsetWidth) return
      const naturalWidth = content.offsetWidth / this.scale
      const available = (this.$el as HTMLElement).clientWidth
      this.fitScale = Math.min(1, Math.max(this.minScale, available / naturalWidth))
    },
  },
})
</script>

<template>
  <span class="no-scrollbar block w-full min-w-0 overflow-x-auto overflow-y-hidden py-0.5">
    <!-- KaTeX maskiert Eingaben selbst, trust ist deaktiviert -->
    <!-- eslint-disable-next-line vue/no-v-html -->
    <span ref="content" class="inline-block" :style="{ fontSize: `${scale}em` }" v-html="html" />
  </span>
</template>
