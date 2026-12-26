import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createFormulaCards } from '@/data/formulaCards'
import CardReveal from '../CardReveal.vue'
import FormulaCardTile from '../FormulaCardTile.vue'

const [collected, missing] = createFormulaCards()

describe('CardReveal', () => {
  it('zeigt die Formel erst nach dem Antippen', async () => {
    const wrapper = mount(CardReveal, { props: { card: collected! } })
    expect(wrapper.text()).not.toContain('Hauptsatz')
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('Hauptsatz')
    expect(wrapper.find('.katex').exists()).toBe(true)
  })
})

describe('FormulaCardTile', () => {
  it('öffnet gesammelte Karten', async () => {
    const wrapper = mount(FormulaCardTile, { props: { card: collected!, color: 'blue' } })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('open')).toHaveLength(1)
  })

  it('verrät die Formel fehlender Karten nicht', () => {
    const wrapper = mount(FormulaCardTile, { props: { card: missing!, color: 'blue' } })
    expect(wrapper.find('button').exists()).toBe(false)
    expect(wrapper.find('.katex').exists()).toBe(false)
  })
})
