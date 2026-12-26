import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import MathFormula from '../MathFormula.vue'
import MathText from '../MathText.vue'

describe('MathFormula', () => {
  it('rendert ohne umgebenden Provider', () => {
    const wrapper = mount(MathFormula, { props: { latex: '\\frac{1}{2}' } })
    expect(wrapper.find('.katex .mfrac').exists()).toBe(true)
  })

  it('übernimmt die eingestellte Vergrößerung', () => {
    const wrapper = mount(MathFormula, {
      props: { latex: 'x' },
      global: { provide: { formulaZoom: () => 1.5 } },
    })
    expect(wrapper.find('span > span').attributes('style')).toContain('1.5em')
  })
})

describe('MathText', () => {
  it('mischt Text und Formeln', () => {
    const wrapper = mount(MathText, { props: { text: 'Der Faktor $x^2$ fehlt' } })
    expect(wrapper.text()).toContain('Der Faktor')
    expect(wrapper.findAll('.katex')).toHaveLength(1)
  })

  it('behandelt HTML als Text', () => {
    const wrapper = mount(MathText, { props: { text: '<b>fett</b>' } })
    expect(wrapper.find('b').exists()).toBe(false)
  })
})
