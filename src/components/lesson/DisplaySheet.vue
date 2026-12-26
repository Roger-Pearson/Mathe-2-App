<script lang="ts">
import { defineComponent } from 'vue'
import BaseSheet from '@/components/base/BaseSheet.vue'
import SegmentedControl from '@/components/base/SegmentedControl.vue'

export default defineComponent({
  name: 'DisplaySheet',
  components: { BaseSheet, SegmentedControl },
  props: {
    open: { type: Boolean, required: true },
    zoom: { type: Number, required: true },
  },
  emits: ['close', 'update:zoom'],
  data() {
    return {
      sizes: [
        { value: 1, label: 'Passend' },
        { value: 1.25, label: 'Groß' },
        { value: 1.5, label: 'Sehr groß' },
      ],
    }
  },
})
</script>

<template>
  <BaseSheet :open="open" title="Formelgröße" @close="$emit('close')">
    <SegmentedControl
      class="bg-ink!"
      label="Formelgröße"
      :options="sizes"
      :model-value="zoom"
      @update:model-value="$emit('update:zoom', Number($event))"
    />
    <p class="mt-4 mb-2 text-muted">Große Formeln kannst du seitlich verschieben.</p>
  </BaseSheet>
</template>
