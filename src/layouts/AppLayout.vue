<script lang="ts">
import { mapStores } from 'pinia'
import { defineComponent } from 'vue'
import { RouterView } from 'vue-router'
import AppBackdrop from '@/components/layout/AppBackdrop.vue'
import AppNav from '@/components/layout/AppNav.vue'
import { useProfileStore } from '@/stores/profile'

/** Rahmen der Hauptbereiche: Navigation unten (mobil) oder links (ab md). */
export default defineComponent({
  name: 'AppLayout',
  components: { AppBackdrop, AppNav, RouterView },
  computed: {
    ...mapStores(useProfileStore),
    color(): string {
      return this.$route.meta.color ?? this.profileStore.activeTopic.color
    },
  },
})
</script>

<template>
  <div class="relative isolate min-h-dvh pb-28 md:pb-10 md:pl-28" :class="`topic-${color}`">
    <AppBackdrop />
    <main class="mx-auto w-full max-w-xl">
      <RouterView v-slot="{ Component, route }">
        <component :is="Component" :key="route.name" class="animate-fade-in" />
      </RouterView>
    </main>
    <AppNav />
  </div>
</template>
