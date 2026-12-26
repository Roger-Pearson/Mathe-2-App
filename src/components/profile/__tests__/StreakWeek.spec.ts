import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createWeek } from '@/data/profile'
import StreakWeek from '../StreakWeek.vue'

describe('StreakWeek', () => {
  it('verbindet nur aufeinanderfolgende gelernte Tage', () => {
    const days = createWeek(new Date(2026, 11, 23))
    const wrapper = mount(StreakWeek, { props: { days } })
    const linked = wrapper
      .findAll('[data-test=link]')
      .map((link) => !link.classes().includes('opacity-20'))
    expect(linked).toEqual([true, false, false, false, false, false])
    expect(wrapper.text()).toContain('Dienstag: gelernt')
    expect(wrapper.text()).toContain('Mittwoch: offen')
  })
})
