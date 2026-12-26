import { mount, RouterLinkStub } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import BaseButton from '../BaseButton.vue'
import BaseInput from '../BaseInput.vue'
import BaseSheet from '../BaseSheet.vue'
import ProgressBar from '../ProgressBar.vue'
import SegmentedControl from '../SegmentedControl.vue'

describe('BaseButton', () => {
  it('rendert einen Button, der sich deaktivieren lässt', () => {
    const wrapper = mount(BaseButton, { props: { disabled: true }, slots: { default: 'Los' } })
    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.attributes('disabled')).toBeDefined()
  })

  it('rendert mit `to` einen Link', () => {
    const wrapper = mount(BaseButton, {
      props: { to: '/lernen' },
      global: { stubs: { RouterLink: RouterLinkStub } },
    })
    expect(wrapper.findComponent(RouterLinkStub).props('to')).toBe('/lernen')
  })
})

describe('BaseInput', () => {
  it('meldet Eingaben und blendet das Passwort ein', async () => {
    const wrapper = mount(BaseInput, {
      props: { id: 'pw', label: 'Passwort', type: 'password' },
    })
    await wrapper.find('input').setValue('test')
    expect(wrapper.emitted('update:modelValue')).toEqual([['test']])
    await wrapper.find('button').trigger('click')
    expect(wrapper.find('input').attributes('type')).toBe('text')
  })
})

describe('SegmentedControl', () => {
  it('markiert die Auswahl und meldet Änderungen', async () => {
    const wrapper = mount(SegmentedControl, {
      props: {
        label: 'Länge',
        modelValue: 3,
        options: [
          { value: 3, label: 'Kurz' },
          { value: 5, label: 'Normal' },
        ],
      },
    })
    const buttons = wrapper.findAll('button')
    expect(buttons.map((button) => button.attributes('aria-pressed'))).toEqual(['true', 'false'])
    await buttons[1]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[5]])
  })
})

describe('ProgressBar', () => {
  it.each([
    [1, 4, '25%'],
    [9, 4, '100%'],
    [1, 0, '0%'],
  ])('%i von %i ergibt %s', (value, max, width) => {
    const wrapper = mount(ProgressBar, { props: { value, max, label: 'Fortschritt' } })
    expect((wrapper.element.firstElementChild as HTMLElement).style.width).toBe(width)
  })
})

describe('BaseSheet', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('schließt per Escape', async () => {
    const wrapper = mount(BaseSheet, { props: { open: true, title: 'Test' } })
    document
      .querySelector('[role=dialog]')!
      .dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    expect(wrapper.emitted('close')).toHaveLength(1)
    wrapper.unmount()
  })

  it('zeigt geschlossen nichts an', () => {
    const wrapper = mount(BaseSheet, { props: { open: false, title: 'Test' } })
    expect(document.querySelector('[role=dialog]')).toBeNull()
    wrapper.unmount()
  })
})
