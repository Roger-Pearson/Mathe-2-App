<script lang="ts">
import { defineComponent } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseSheet from '@/components/base/BaseSheet.vue'

export default defineComponent({
  name: 'LeaveSheet',
  components: { BaseButton, BaseSheet },
  props: {
    open: { type: Boolean, required: true },
  },
  emits: ['stay', 'leave'],
})
</script>

<template>
  <BaseSheet :open="open" title="Runde abbrechen?" @close="$emit('stay')">
    <p class="mb-5 text-lg text-muted">Deine Antworten aus dieser Runde gehen dabei verloren.</p>
    <div class="flex flex-col gap-3">
      <BaseButton @click="$emit('stay')">Weiter üben</BaseButton>
      <BaseButton variant="quiet" @click="$emit('leave')">Runde abbrechen</BaseButton>
    </div>
  </BaseSheet>
</template>
