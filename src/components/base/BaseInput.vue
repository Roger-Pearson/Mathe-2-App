<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import IconButton from './IconButton.vue'

export default defineComponent({
  name: 'BaseInput',
  components: { IconButton },
  props: {
    id: { type: String, required: true },
    label: { type: String, required: true },
    modelValue: { type: String, default: '' },
    type: { type: String as PropType<'text' | 'email' | 'password'>, default: 'text' },
    autocomplete: { type: String, default: undefined },
  },
  emits: {
    'update:modelValue': (value: string) => typeof value === 'string',
  },
  data() {
    return { revealed: false }
  },
  computed: {
    inputType(): string {
      return this.type === 'password' && this.revealed ? 'text' : this.type
    },
  },
  methods: {
    onInput(event: Event) {
      this.$emit('update:modelValue', (event.target as HTMLInputElement).value)
    },
  },
})
</script>

<template>
  <div
    class="relative flex items-center rounded-3xl border-2 border-line bg-surface transition-colors focus-within:border-topic"
  >
    <input
      :id="id"
      :type="inputType"
      :value="modelValue"
      :autocomplete="autocomplete"
      placeholder=" "
      class="peer h-16 w-full min-w-0 bg-transparent px-5 pt-5 text-lg outline-none"
      @input="onInput"
    />
    <label
      :for="id"
      class="pointer-events-none absolute top-2.5 left-5 text-sm text-muted transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-lg peer-focus:top-2.5 peer-focus:text-sm"
    >
      {{ label }}
    </label>
    <IconButton
      v-if="type === 'password'"
      icon="eye"
      :label="revealed ? 'Passwort verbergen' : 'Passwort anzeigen'"
      :aria-pressed="revealed"
      class="mr-2"
      :class="revealed ? 'text-chalk' : 'text-muted'"
      @click="revealed = !revealed"
    />
  </div>
</template>
