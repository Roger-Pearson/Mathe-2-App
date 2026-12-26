import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useLessonStore } from '@/stores/lesson'
import PracticeView from '../PracticeView.vue'

describe('PracticeView', () => {
  const push = vi.fn<(to: { name: string }) => void>()

  beforeEach(() => {
    push.mockClear()
    setActivePinia(createPinia())
  })

  function mountView() {
    return mount(PracticeView, { global: { mocks: { $router: { push } } } })
  }

  function button(wrapper: ReturnType<typeof mountView>, text: string) {
    return wrapper.findAll('button').find((entry) => entry.text().includes(text))!
  }

  it('startet eine Runde mit den gewählten Filtern', async () => {
    const wrapper = mountView()
    await button(wrapper, 'Reihen').trigger('click')
    await button(wrapper, 'Fehler finden').trigger('click')
    await button(wrapper, 'Kurz').trigger('click')
    await button(wrapper, '3 Aufgaben starten').trigger('click')
    expect(useLessonStore().questions.map(({ topic }) => topic)).toEqual([
      'integrals',
      'series',
      'integrals',
    ])
    expect(push).toHaveBeenCalledWith({ name: 'lesson' })
  })

  it('bietet auch bei einem Thema und Typ drei verschiedene Längen', async () => {
    const wrapper = mountView()
    await button(wrapper, 'Schnellfrage').trigger('click')
    for (const [length, start] of [
      ['Kurz', '1 Aufgabe starten'],
      ['Normal', '2 Aufgaben starten'],
      ['Lang', '3 Aufgaben starten'],
    ] as const) {
      await button(wrapper, length).trigger('click')
      expect(button(wrapper, 'starten').text()).toBe(start)
    }
  })

  it('braucht mindestens ein Thema', async () => {
    const wrapper = mountView()
    await button(wrapper, 'Integrale').trigger('click')
    expect(button(wrapper, 'Wähle ein Thema').attributes('disabled')).toBeDefined()
  })
})
