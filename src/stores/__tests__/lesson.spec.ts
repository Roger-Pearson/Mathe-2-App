import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useLessonStore } from '../lesson'
import { useProfileStore } from '../profile'

function answer(correct: boolean) {
  const store = useLessonStore()
  const option = store.current!.options.find(({ isCorrect }) => isCorrect === correct)!
  store.select(option.label)
  store.check()
}

describe('lesson store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('sperrt die Auswahl nach dem Bestätigen', () => {
    const store = useLessonStore()
    store.start({ topics: ['integrals'] })
    store.select('B')
    store.check()
    store.select('A')
    expect(store.selectedOption?.label).toBe('B')
  })

  it('bestätigt nichts ohne Auswahl', () => {
    const store = useLessonStore()
    store.start({ topics: ['integrals'] })
    store.check()
    expect(store.isChecked).toBe(false)
  })

  it('verbucht Punkte, Tag, Lektion und Karte genau einmal', () => {
    const store = useLessonStore()
    const profile = useProfileStore()
    const before = { points: profile.points, streak: profile.streak }
    store.start({ topics: ['integrals'], limit: 2 }, 'integrals-3')
    answer(true)
    store.next()
    answer(false)
    store.finish()
    store.finish()

    expect(store.result).toMatchObject({ correct: 1, total: 2, points: 15 })
    expect(profile.points).toBe(before.points + 15)
    expect(profile.streak).toBe(before.streak + 1)
    expect(profile.topicById('integrals').completedLessons).toBe(3)
    expect(store.result?.card?.collected).toBe(true)
  })

  it('rückt den Lernpfad nur mit der aktuellen Lektion vor', () => {
    const store = useLessonStore()
    store.start({ topics: ['integrals'], limit: 1 }, 'integrals-1')
    answer(true)
    store.finish()
    expect(useProfileStore().topicById('integrals').completedLessons).toBe(2)
  })
})
