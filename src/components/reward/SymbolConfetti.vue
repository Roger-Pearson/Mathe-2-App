<script lang="ts">
import { defineComponent } from 'vue'

const symbols = ['∫', '∑', 'π', 'λ', '∞', '∂', '√', 'Δ']

interface Piece {
  symbol: string
  style: Record<string, string>
}

/** Konfetti aus Mathesymbolen, rein dekorativ. */
export default defineComponent({
  name: 'SymbolConfetti',
  props: {
    count: { type: Number, default: 26 },
  },
  computed: {
    pieces(): Piece[] {
      return Array.from({ length: this.count }, (_, i) => ({
        symbol: symbols[i % symbols.length]!,
        style: {
          left: `${(i * 37) % 100}%`,
          fontSize: `${22 + ((i * 13) % 26)}px`,
          animationDelay: `${(i * 90) % 1100}ms`,
          animationDuration: `${2200 + ((i * 310) % 1600)}ms`,
          '--spin': `${(i % 2 ? 1 : -1) * (120 + ((i * 47) % 240))}deg`,
        },
      }))
    },
  },
})
</script>

<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <span v-for="(piece, i) in pieces" :key="i" class="piece" :style="piece.style">
      {{ piece.symbol }}
    </span>
  </div>
</template>

<style scoped>
.piece {
  position: absolute;
  top: -60px;
  font-weight: 800;
  opacity: 0;
  animation: fall linear both;
}

@keyframes fall {
  0% {
    opacity: 0.28;
    transform: translateY(0) rotate(0);
  }
  80% {
    opacity: 0.28;
  }
  100% {
    opacity: 0;
    transform: translateY(105dvh) rotate(var(--spin));
  }
}
</style>
