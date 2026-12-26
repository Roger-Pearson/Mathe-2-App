import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import AuthForm from '../AuthForm.vue'

describe('AuthForm', () => {
  it('fragt nur bei der Registrierung nach dem Namen', async () => {
    const wrapper = mount(AuthForm, { props: { mode: 'register' } })
    expect(wrapper.findAll('input')).toHaveLength(3)
    await wrapper.setProps({ mode: 'login' })
    expect(wrapper.findAll('input')).toHaveLength(2)
    expect(wrapper.find('button[type=submit]').text()).toBe('Anmelden')
  })

  it('gibt beim Absenden keine Eingaben nach außen', async () => {
    const wrapper = mount(AuthForm, { props: { mode: 'login' } })
    await wrapper.find('form').trigger('submit')
    expect(wrapper.emitted('submit')).toEqual([[]])
  })
})
