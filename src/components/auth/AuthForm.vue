<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'

export type AuthMode = 'login' | 'register'

/** Reine Oberfläche: Eingaben bleiben in der Komponente und werden nicht geprüft oder gesendet. */
export default defineComponent({
  name: 'AuthForm',
  components: { BaseButton, BaseInput },
  props: {
    mode: { type: String as PropType<AuthMode>, required: true },
  },
  emits: ['submit'],
  data() {
    return { name: '', email: '', password: '' }
  },
  computed: {
    isRegister(): boolean {
      return this.mode === 'register'
    },
  },
})
</script>

<template>
  <form class="flex flex-col gap-3" novalidate @submit.prevent="$emit('submit')">
    <BaseInput
      v-if="isRegister"
      id="auth-name"
      v-model="name"
      label="Wie heißt du?"
      autocomplete="given-name"
    />
    <BaseInput id="auth-email" v-model="email" label="E-Mail" type="email" autocomplete="email" />
    <BaseInput
      id="auth-password"
      v-model="password"
      label="Passwort"
      type="password"
      :autocomplete="isRegister ? 'new-password' : 'current-password'"
    />
    <BaseButton type="submit" class="mt-2 w-full">
      {{ isRegister ? 'Konto erstellen' : 'Anmelden' }}
    </BaseButton>
  </form>
</template>
