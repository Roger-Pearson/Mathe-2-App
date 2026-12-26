import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { questions } from '@/data/questions'
import AnswerBadge from '../AnswerBadge.vue'
import AnswerCard from '../AnswerCard.vue'
import AnswerList from '../AnswerList.vue'
import FeedbackPanel from '../FeedbackPanel.vue'
import LessonFooter from '../LessonFooter.vue'
import QuestionPrompt from '../QuestionPrompt.vue'

const question = questions[0]!

describe('AnswerList', () => {
  it('meldet die angetippte Antwort', async () => {
    const wrapper = mount(AnswerList, { props: { question } })
    await wrapper.findAll('button')[1]!.trigger('click')
    expect(wrapper.emitted('select')).toEqual([['B']])
  })

  it('ist nach dem Bestätigen gesperrt und löst alle Antworten auf', async () => {
    const wrapper = mount(AnswerList, { props: { question, selected: 'B', checked: true } })
    await wrapper.findAll('button')[0]!.trigger('click')
    expect(wrapper.emitted('select')).toBeUndefined()
    const states = wrapper.findAllComponents(AnswerCard).map((card) => card.props('state'))
    expect(states).toEqual(['correct', 'wrong', 'other', 'other'])
  })
})

describe('AnswerCard', () => {
  it('überlässt die Erklärung der gewählten Antwort dem Feedback-Panel', () => {
    const option = question.options[1]!
    const wrapper = mount(AnswerCard, {
      props: { option, kind: question.kind, state: 'wrong', selected: true },
    })
    expect(wrapper.text()).not.toContain('vergessen')
  })

  it('zeigt die Erklärung erst nach dem Bestätigen', async () => {
    const option = question.options[1]!
    const wrapper = mount(AnswerCard, { props: { option, kind: question.kind, state: 'idle' } })
    expect(wrapper.text()).not.toContain('vergessen')
    await wrapper.setProps({ state: 'other' })
    expect(wrapper.text()).toContain('vergessen')
  })
})

describe('AnswerBadge', () => {
  it.each([
    ['correct', 'single_correct_path', 'Korrekt'],
    ['wrong', 'single_correct_path', 'Fehler'],
    ['other', 'single_correct_path', ''],
    ['correct', 'find_error', 'Hier ist der Fehler'],
    ['wrong', 'find_error', 'Nicht hier'],
    ['other', 'find_error', ''],
    ['idle', 'quick_choice', ''],
  ] as const)('%s bei %s zeigt „%s“', (state, kind, text) => {
    expect(mount(AnswerBadge, { props: { state, kind } }).text()).toBe(text)
  })
})

describe('LessonFooter', () => {
  it('lässt sich erst mit Auswahl bestätigen', async () => {
    const wrapper = mount(LessonFooter)
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
    await wrapper.setProps({ canConfirm: true })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('confirm')).toHaveLength(1)
  })

  it('bietet Zurück nur an, wenn es möglich ist', async () => {
    const wrapper = mount(LessonFooter, { props: { canGoBack: true } })
    await wrapper.find('[aria-label="Zurück"]').trigger('click')
    expect(wrapper.emitted('back')).toHaveLength(1)
  })
})

describe('FeedbackPanel', () => {
  it('unterscheidet richtig, falsch und die letzte Aufgabe', async () => {
    const wrapper = mount(FeedbackPanel, { props: { correct: true, text: 'Super' } })
    expect(wrapper.text()).toContain('Stimmt genau!')
    expect(wrapper.find('button').text()).toBe('Weiter')
    await wrapper.setProps({ correct: false, isLast: true })
    expect(wrapper.text()).toContain('Noch nicht ganz')
    expect(wrapper.find('button').text()).toBe('Zum Ergebnis')
  })
})

describe('QuestionPrompt', () => {
  it('zeigt den Tipp erst auf Wunsch', async () => {
    const wrapper = mount(QuestionPrompt, { props: { question } })
    expect(wrapper.text()).not.toContain('alle Rechenschritte')
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('alle Rechenschritte')
  })
})
