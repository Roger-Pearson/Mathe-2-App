<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { supabase } from '../utils/supabase'
  
  const tests = ref<{ id: number; created_at: string }[]>([])

  async function getTests() {
    const { data, error, status } = await supabase.from('Test').select()
    if (error) {
      console.error('Supabase-Request fehlgeschlagen:', status, error.code, error.message)
      return
    }
    data[0].created_at = new Date(data[0].created_at).toLocaleDateString();
    tests.value = data ?? []
  }

  onMounted(() => {
    getTests()
  })

</script>

<template>
  <ul>
    <li v-for="test in tests" :key="test.id">{{ test.created_at }}</li>
  </ul>
</template>
