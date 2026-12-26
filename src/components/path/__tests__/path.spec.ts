import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createTopics } from '@/data/topics'
import LearningPath from '../LearningPath.vue'
import NextLessonCard from '../NextLessonCard.vue'
import PathNode from '../PathNode.vue'
import TopicTabs from '../TopicTabs.vue'

const topics = createTopics()
const topic = topics[0]!

describe('LearningPath', () => {
  it('leitet den Status aus dem Fortschritt ab', () => {
    const wrapper = mount(LearningPath, { props: { topic } })
    const states = wrapper.findAllComponents(PathNode).map((node) => node.props('status'))
    expect(states).toEqual(['done', 'done', 'current', 'open', 'open', 'open'])
  })

  it('öffnet auch Lektionen, die noch nicht dran sind', async () => {
    const wrapper = mount(LearningPath, { props: { topic } })
    await wrapper.findAll('button')[5]!.trigger('click')
    expect(wrapper.emitted('open')).toEqual([[topic.lessons[5]]])
  })
})

describe('NextLessonCard', () => {
  it('startet die nächste offene Lektion', async () => {
    const wrapper = mount(NextLessonCard, { props: { topic } })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('start')).toEqual([[topic.lessons[2]]])
  })

  it('bleibt nutzbar, wenn alles erledigt ist', async () => {
    const finished = { ...topic, completedLessons: topic.lessons.length }
    const wrapper = mount(NextLessonCard, { props: { topic: finished, todayDone: true } })
    expect(wrapper.text()).toContain('Noch eine Runde')
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('start')).toEqual([[topic.lessons[5]]])
  })
})

describe('TopicTabs', () => {
  it('wechselt das Thema', async () => {
    const wrapper = mount(TopicTabs, { props: { topics, modelValue: 'integrals' } })
    await wrapper.find('[aria-label="Reihen"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([['series']])
  })
})
