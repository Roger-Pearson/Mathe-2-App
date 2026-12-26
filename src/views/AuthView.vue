<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import { RouterLink } from 'vue-router'
import AuthForm, { type AuthMode } from '@/components/auth/AuthForm.vue'
import AuthHero from '@/components/auth/AuthHero.vue'
import AppBackdrop from '@/components/layout/AppBackdrop.vue'
import SegmentedControl from '@/components/base/SegmentedControl.vue'

export default defineComponent({
  name: 'AuthView',
  components: { AppBackdrop, AuthForm, AuthHero, RouterLink, SegmentedControl },
  props: {
    mode: { type: String as PropType<AuthMode>, required: true },
  },
  data() {
    return {
      modes: [
        { value: 'register', label: 'Neu hier' },
        { value: 'login', label: 'Schon dabei' },
      ],
    }
  },
  methods: {
    switchMode(mode: string | number) {
      this.$router.replace({ name: String(mode) })
    },
    submit() {
      this.$router.push({ name: this.mode === 'register' ? 'goal' : 'home' })
    },
  },
})
</script>

<template>
  <main
    class="topic-violet relative isolate grid min-h-dvh grid-rows-[minmax(17rem,1fr)_auto] md:grid-cols-2 md:grid-rows-1"
  >
    <AppBackdrop />
    <AuthHero
      :title="
        mode === 'register' ? 'Jeden Tag ein bisschen Mathe.' : 'Schön, dass du wieder da bist.'
      "
      :mood="mode === 'register' ? 'happy' : 'wow'"
    />
    <div class="pb-safe mx-auto flex w-full max-w-md flex-col justify-center gap-4 px-5 pt-5">
      <SegmentedControl
        label="Registrieren oder anmelden"
        :options="modes"
        :model-value="mode"
        @update:model-value="switchMode"
      />
      <AuthForm :mode="mode" @submit="submit" />
      <RouterLink
        :to="{ name: 'home' }"
        class="mx-auto flex min-h-11 items-center font-semibold text-muted underline decoration-2 underline-offset-4 hover:text-chalk"
      >
        Erst mal ohne Konto umschauen
      </RouterLink>
    </div>
  </main>
</template>
