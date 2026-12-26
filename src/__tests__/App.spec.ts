import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from '../App.vue'
import { routes } from '../router'

async function mountAt(path: string) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  router.push(path)
  await router.isReady()
  const wrapper = mount(App, { global: { plugins: [createPinia(), router] } })
  return { wrapper, router }
}

describe('App', () => {
  it('startet mit der Registrierung', async () => {
    const { wrapper } = await mountAt('/')
    expect(wrapper.text()).toContain('Konto erstellen')
  })

  it('zeigt den Lernpfad mit Navigation', async () => {
    const { wrapper } = await mountAt('/lernen')
    expect(wrapper.text()).toContain('Heute üben')
    expect(wrapper.find('nav').exists()).toBe(true)
  })

  it('gibt dem Profil eine eigene Farbe, unabhängig vom Thema', async () => {
    const { wrapper, router } = await mountAt('/profil')
    expect(wrapper.find('.topic-teal').exists()).toBe(true)
    await router.push('/lernen')
    expect(wrapper.find('.topic-teal').exists()).toBe(false)
  })

  it('leitet unbekannte Adressen zum Lernpfad um', async () => {
    const { router } = await mountAt('/gibt-es-nicht')
    expect(router.currentRoute.value.name).toBe('home')
  })
})
