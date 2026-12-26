<script lang="ts">
import { mapStores } from 'pinia'
import { defineComponent } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import AppBackdrop from '@/components/layout/AppBackdrop.vue'
import IntiMascot from '@/components/mascot/IntiMascot.vue'
import StreakWeek from '@/components/profile/StreakWeek.vue'
import CardReveal from '@/components/reward/CardReveal.vue'
import SymbolConfetti from '@/components/reward/SymbolConfetti.vue'
import { useLessonStore, type RoundResult } from '@/stores/lesson'
import { useProfileStore } from '@/stores/profile'

export default defineComponent({
  name: 'RewardView',
  components: { AppBackdrop, BaseButton, CardReveal, IntiMascot, StreakWeek, SymbolConfetti },
  computed: {
    ...mapStores(useLessonStore, useProfileStore),
    result(): RoundResult {
      return this.lessonStore.result!
    },
    topicClass(): string {
      return `topic-${this.profileStore.topicById(this.result.topicId).color}`
    },
    isPerfect(): boolean {
      return this.result.correct === this.result.total
    },
    title(): string {
      return this.isPerfect ? 'Fehlerfrei!' : 'Runde geschafft!'
    },
  },
})
</script>

<template>
  <main
    class="relative isolate min-h-dvh bg-topic text-ink [--week-bg:var(--topic)]"
    :class="topicClass"
  >
    <AppBackdrop tone="bright" />
    <SymbolConfetti class="-z-10" />
    <div
      class="pt-safe pb-safe mx-auto flex min-h-dvh max-w-md flex-col justify-between gap-6 px-5"
    >
      <header class="flex items-center gap-4 pt-4">
        <IntiMascot mood="wow" class="h-40 shrink-0 animate-bob" />
        <div>
          <h1 class="text-4xl leading-none font-extrabold">{{ title }}</h1>
          <p class="mt-3 text-xl leading-snug">
            <template v-if="!isPerfect">
              {{ result.correct }} von {{ result.total }} richtig<br />
            </template>
            <strong>+{{ result.points }} Punkte</strong>
          </p>
        </div>
      </header>

      <CardReveal v-if="result.card" :card="result.card" />
      <p v-else class="rounded-[1.75rem] bg-ink p-5 text-lg text-chalk">
        Du hast schon alle Formelkarten zu diesem Thema.
      </p>

      <section>
        <h2 class="mb-3 text-xl font-bold">{{ profileStore.streak }} Tage stetig dabei</h2>
        <StreakWeek :days="profileStore.week" />
      </section>

      <BaseButton variant="ink" :to="{ name: 'home' }">Weiter</BaseButton>
    </div>
  </main>
</template>
