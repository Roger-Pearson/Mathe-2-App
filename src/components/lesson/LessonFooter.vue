<script lang="ts">
import { defineComponent } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'

export default defineComponent({
  name: 'LessonFooter',
  components: { BaseButton, BaseIcon },
  props: {
    canConfirm: { type: Boolean, default: false },
    canGoBack: { type: Boolean, default: false },
  },
  emits: ['confirm', 'back'],
})
</script>

<template>
  <div class="mx-auto flex max-w-2xl gap-3 px-4 pt-3">
    <BaseButton
      v-if="canGoBack"
      variant="quiet"
      aria-label="Zurück"
      class="!px-4"
      @click="$emit('back')"
    >
      <BaseIcon name="arrow-left" />
    </BaseButton>
    <BaseButton class="flex-1" :disabled="!canConfirm" @click="$emit('confirm')">
      {{ canConfirm ? 'Bestätigen' : 'Wähle eine Antwort' }}
    </BaseButton>
  </div>
</template>
