<script lang="ts">
import { mapStores } from 'pinia'
import { defineComponent } from 'vue'
import BaseSheet from '@/components/base/BaseSheet.vue'
import ScreenHeader from '@/components/layout/ScreenHeader.vue'
import FormulaCard from '@/components/reward/FormulaCard.vue'
import FormulaCardTile from '@/components/reward/FormulaCardTile.vue'
import { useProfileStore } from '@/stores/profile'
import type { FormulaCardData } from '@/types/learning'

export default defineComponent({
  name: 'CollectionView',
  components: { BaseSheet, FormulaCard, FormulaCardTile, ScreenHeader },
  data() {
    return { card: null as FormulaCardData | null, sheetOpen: false }
  },
  computed: {
    ...mapStores(useProfileStore),
  },
  methods: {
    open(card: FormulaCardData) {
      this.card = card
      this.sheetOpen = true
    },
  },
})
</script>

<template>
  <div>
    <ScreenHeader title="Formelkarten" subtitle="Jede Runde bringt eine neue." />
    <div class="grid grid-cols-2 gap-3 px-4 sm:grid-cols-3">
      <FormulaCardTile
        v-for="entry in profileStore.cards"
        :key="entry.id"
        :card="entry"
        :color="profileStore.topicById(entry.topic).color"
        @open="open(entry)"
      />
    </div>
    <BaseSheet :open="sheetOpen" :title="card?.title ?? ''" @close="sheetOpen = false">
      <FormulaCard v-if="card" :card="card" hide-title />
    </BaseSheet>
  </div>
</template>
