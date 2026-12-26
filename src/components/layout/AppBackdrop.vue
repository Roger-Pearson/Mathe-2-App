<script lang="ts">
import { defineComponent, type PropType } from 'vue'

const symbols = [
  { text: '∫', style: { top: '7%', right: '-3%', fontSize: '15rem', rotate: '12deg' } },
  { text: 'π', style: { top: '38%', left: '-6%', fontSize: '12rem', rotate: '-16deg' } },
  { text: '∑', style: { top: '66%', right: '2%', fontSize: '10rem', rotate: '9deg' } },
]

/**
 * Hintergrund aus gestaffelten Kurven, Karopapier und großen Symbolen in der Themenfarbe.
 * Das Elternelement braucht `isolate`, damit die Ebene hinter dem Inhalt bleibt.
 */
export default defineComponent({
  name: 'AppBackdrop',
  props: {
    /** `bright` für Flächen, die ganz in der Themenfarbe stehen */
    tone: { type: String as PropType<'dark' | 'bright'>, default: 'dark' },
  },
  data() {
    return { symbols }
  },
})
</script>

<template>
  <div
    class="backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    :class="`backdrop-${tone}`"
    aria-hidden="true"
  >
    <svg class="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path class="layer-1" d="M0 0H100V20C82 36 70 12 48 20S18 40 0 27Z" />
      <path class="layer-1" d="M0 52C20 38 34 40 52 52S84 66 100 50V100H0Z" />
      <path class="layer-2" d="M0 72C18 82 32 62 54 68S84 86 100 74V100H0Z" />
      <path class="layer-3" d="M0 92C22 80 40 82 58 90S88 94 100 86V100H0Z" />
    </svg>
    <span v-for="symbol in symbols" :key="symbol.text" class="symbol" :style="symbol.style">
      {{ symbol.text }}
    </span>
    <div class="graph-paper absolute inset-0" />
  </div>
</template>

<style scoped>
.backdrop {
  transition: background-color 0.5s;
}
.backdrop-dark {
  --shade: var(--deep);
  --base: 12%;
  --l1: 20%;
  --l2: 30%;
  --l3: 42%;
}
.backdrop-bright {
  --shade: var(--color-chalk);
  --base: 100%;
  --l1: 88%;
  --l2: 76%;
  --l3: 64%;
}
.backdrop {
  background-color: color-mix(in oklab, var(--topic) var(--base), var(--shade));
}
.layer-1,
.layer-2,
.layer-3 {
  transition: fill 0.5s;
}
.layer-1 {
  fill: color-mix(in oklab, var(--topic) var(--l1), var(--shade));
}
.layer-2 {
  fill: color-mix(in oklab, var(--topic) var(--l2), var(--shade));
}
.layer-3 {
  fill: color-mix(in oklab, var(--topic) var(--l3), var(--shade));
}
.symbol {
  position: absolute;
  font-weight: 800;
  line-height: 1;
  color: var(--topic);
  opacity: 0.13;
}
.backdrop-bright .symbol {
  color: var(--color-chalk);
  opacity: 0.3;
}
</style>
