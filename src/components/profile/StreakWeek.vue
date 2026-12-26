<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { StreakDay } from '@/types/learning'

/**
 * Die Woche als Graph: gelernte Tage sind gefüllte Punkte auf einer durchgehenden Linie,
 * offene Tage hohle Punkte, wie Definitionslücken. Die Farbe folgt der Textfarbe.
 */
export default defineComponent({
  name: 'StreakWeek',
  props: {
    days: { type: Array as PropType<StreakDay[]>, required: true },
  },
  methods: {
    isLinked(index: number): boolean {
      return !!this.days[index]?.done && !!this.days[index + 1]?.done
    },
    describe(day: StreakDay): string {
      return `${day.name}: ${day.done ? 'gelernt' : 'offen'}`
    },
  },
})
</script>

<template>
  <ol class="grid grid-cols-7">
    <li
      v-for="(day, index) in days"
      :key="day.name"
      class="relative flex flex-col items-center gap-1.5"
    >
      <span
        v-if="index < days.length - 1"
        class="absolute top-3 left-1/2 h-1 w-full -translate-y-1/2 bg-current"
        :class="{ 'opacity-20': !isLinked(index) }"
        data-test="link"
      />
      <span
        class="relative size-6 rounded-full border-4 border-current bg-[var(--week-bg)]"
        data-test="dot"
      >
        <span
          v-if="day.done"
          class="absolute -inset-1 rounded-full bg-current"
          :class="{ 'animate-pop': day.isToday }"
        />
      </span>
      <span class="text-sm" :class="day.isToday ? 'font-extrabold' : ''" aria-hidden="true">
        {{ day.label }}
      </span>
      <span class="sr-only">{{ describe(day) }}</span>
    </li>
  </ol>
</template>
