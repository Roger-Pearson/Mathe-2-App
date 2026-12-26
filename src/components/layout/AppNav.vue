<script lang="ts">
import { defineComponent } from 'vue'
import { RouterLink } from 'vue-router'
import BaseIcon, { type IconName } from '@/components/base/BaseIcon.vue'

const items: { name: string; label: string; icon: IconName }[] = [
  { name: 'home', label: 'Lernen', icon: 'curve' },
  { name: 'practice', label: 'Üben', icon: 'practice' },
  { name: 'collection', label: 'Karten', icon: 'cards' },
  { name: 'profile', label: 'Profil', icon: 'user' },
]

export default defineComponent({
  name: 'AppNav',
  components: { BaseIcon, RouterLink },
  data() {
    return { items }
  },
})
</script>

<template>
  <nav
    aria-label="Hauptnavigation"
    class="fixed inset-x-3 bottom-3 z-30 mx-auto mb-[env(safe-area-inset-bottom)] max-w-md rounded-[1.75rem] bg-raised p-1.5 shadow-[0_8px_30px_rgb(0_0_0/0.45)] md:inset-x-auto md:top-1/2 md:bottom-auto md:left-4 md:-translate-y-1/2"
  >
    <ul class="flex md:flex-col">
      <li v-for="item in items" :key="item.name" class="min-w-0 flex-1">
        <RouterLink
          :to="{ name: item.name }"
          class="flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-[1.35rem] px-3 text-sm font-semibold text-muted transition duration-200 active:scale-95 md:py-2"
          active-class="bg-chalk !text-ink"
        >
          <BaseIcon :name="item.icon" />
          {{ item.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
