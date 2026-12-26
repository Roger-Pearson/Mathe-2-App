<script lang="ts">
import { mapStores } from 'pinia'
import { defineComponent } from 'vue'
import GoalOptionButton from '@/components/auth/GoalOptionButton.vue'
import AppBackdrop from '@/components/layout/AppBackdrop.vue'
import IntiMascot from '@/components/mascot/IntiMascot.vue'
import { goalOptions } from '@/data/profile'
import { useProfileStore } from '@/stores/profile'

export default defineComponent({
  name: 'GoalView',
  components: { AppBackdrop, GoalOptionButton, IntiMascot },
  data() {
    return { goals: goalOptions, colors: ['topic-blue', 'topic-violet', 'topic-orange'] }
  },
  computed: {
    ...mapStores(useProfileStore),
  },
  methods: {
    choose(minutes: number) {
      this.profileStore.dailyGoal = minutes
      this.$router.push({ name: 'home' })
    },
  },
})
</script>

<template>
  <main
    class="topic-violet pb-safe relative isolate mx-auto flex min-h-dvh max-w-lg flex-col justify-center gap-6 px-5 pt-6"
  >
    <AppBackdrop />
    <header class="flex items-end gap-4">
      <IntiMascot mood="wow" class="h-32 shrink-0 animate-bob" />
      <div>
        <h1 class="text-4xl leading-none font-extrabold">Wie viel Zeit am Tag?</h1>
        <p class="mt-2 text-lg text-muted">Du kannst das jederzeit ändern.</p>
      </div>
    </header>
    <ul class="flex flex-col gap-3">
      <li
        v-for="(goal, index) in goals"
        :key="goal.minutes"
        class="animate-rise"
        :class="colors[index]"
        :style="{ animationDelay: `${index * 70}ms` }"
      >
        <GoalOptionButton :goal="goal" @choose="choose(goal.minutes)" />
      </li>
    </ul>
  </main>
</template>
