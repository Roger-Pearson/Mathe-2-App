<script lang="ts">
import { mapStores } from 'pinia'
import { defineComponent } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseIcon from '@/components/base/BaseIcon.vue'
import SegmentedControl from '@/components/base/SegmentedControl.vue'
import IntiMascot from '@/components/mascot/IntiMascot.vue'
import ProfileStat from '@/components/profile/ProfileStat.vue'
import StreakWeek from '@/components/profile/StreakWeek.vue'
import TopicProgress from '@/components/profile/TopicProgress.vue'
import { goalOptions } from '@/data/profile'
import { useProfileStore } from '@/stores/profile'

export default defineComponent({
  name: 'ProfileView',
  components: {
    BaseIcon,
    BaseButton,
    IntiMascot,
    ProfileStat,
    SegmentedControl,
    StreakWeek,
    TopicProgress,
  },
  data() {
    return {
      goals: goalOptions.map(({ minutes }) => ({ value: minutes, label: `${minutes} Min.` })),
    }
  },
  computed: {
    ...mapStores(useProfileStore),
  },
})
</script>

<template>
  <div class="flex flex-col gap-8 px-4 pt-5">
    <section
      class="relative overflow-hidden rounded-[2rem] bg-topic p-5 text-ink [--week-bg:var(--topic)]"
    >
      <h1 class="text-4xl leading-none font-extrabold">Hey {{ profileStore.name }}!</h1>
      <div class="mt-6 mb-7 flex gap-7">
        <ProfileStat :value="profileStore.streak" label="Tage stetig" />
        <ProfileStat :value="profileStore.points" label="Punkte" />
      </div>
      <StreakWeek class="relative z-10" :days="profileStore.week" />
      <IntiMascot
        :mood="profileStore.todayDone ? 'wow' : 'sleepy'"
        class="absolute top-3 right-3 h-36"
      />
    </section>

    <section>
      <h2 class="mb-3 text-xl font-bold">Tagesziel</h2>
      <SegmentedControl
        label="Tagesziel"
        :options="goals"
        :model-value="profileStore.dailyGoal"
        @update:model-value="profileStore.dailyGoal = Number($event)"
      />
    </section>

    <section>
      <h2 class="mb-3 text-xl font-bold">Dein Stand</h2>
      <div class="flex flex-col gap-4">
        <TopicProgress v-for="topic in profileStore.topics" :key="topic.id" :topic="topic" />
      </div>
    </section>

    <BaseButton variant="quiet" :to="{ name: 'login' }">
      <BaseIcon name="logout" />
      Abmelden
    </BaseButton>
  </div>
</template>
