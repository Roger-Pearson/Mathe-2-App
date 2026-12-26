<script lang="ts">
import { defineComponent } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import IntiMascot from '@/components/mascot/IntiMascot.vue'
import MathText from '@/components/math/MathText.vue'

export default defineComponent({
  name: 'FeedbackPanel',
  components: { BaseButton, BaseIcon, IntiMascot, MathText },
  props: {
    correct: { type: Boolean, required: true },
    /** Erklärung zur gewählten Antwort */
    text: { type: String, default: '' },
    isLast: { type: Boolean, default: false },
  },
  emits: ['next'],
})
</script>

<template>
  <section
    role="status"
    class="pb-safe relative animate-rise rounded-t-[2rem] text-ink"
    :class="correct ? 'bg-correct' : 'bg-wrong'"
  >
    <div class="mx-auto max-w-2xl px-5 pt-4">
      <div class="relative min-h-20 pr-24">
        <h2 class="text-2xl font-extrabold">{{ correct ? 'Stimmt genau!' : 'Noch nicht ganz' }}</h2>
        <MathText v-if="text" :text="text" class="mt-1 block text-lg leading-snug" />
        <IntiMascot
          :mood="correct ? 'wow' : 'oops'"
          class="absolute -top-12 right-0 h-32 animate-pop"
        />
      </div>
      <BaseButton variant="ink" class="mt-3 w-full" @click="$emit('next')">
        {{ isLast ? 'Zum Ergebnis' : 'Weiter' }}
        <BaseIcon name="arrow-right" />
      </BaseButton>
    </div>
  </section>
</template>
