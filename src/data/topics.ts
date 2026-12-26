import type { Lesson, Topic, TopicId } from '@/types/learning'

function lessons(topic: TopicId, titles: string[]): Lesson[] {
  return titles.map((title, index) => ({ id: `${topic}-${index + 1}`, title }))
}

export function createTopics(): Topic[] {
  return [
    {
      id: 'integrals',
      title: 'Integrale',
      symbol: '\\int',
      color: 'blue',
      curve: 'sine',
      completedLessons: 2,
      lessons: lessons('integrals', [
        'Stammfunktionen',
        'Bestimmte Integrale',
        'Substitution',
        'Partielle Integration',
        'Uneigentliche Integrale',
        'Alles gemischt',
      ]),
    },
    {
      id: 'series',
      title: 'Reihen',
      symbol: '\\sum',
      color: 'violet',
      curve: 'steps',
      completedLessons: 1,
      lessons: lessons('series', [
        'Geometrische Reihe',
        'Konvergenzkriterien',
        'Potenzreihen',
        'Taylorpolynome',
        'Alles gemischt',
      ]),
    },
    {
      id: 'odes',
      title: 'Differential\u00adgleichungen',
      symbol: "y'",
      color: 'orange',
      curve: 'damped',
      completedLessons: 0,
      lessons: lessons('odes', [
        'Trennung der Variablen',
        'Anfangswertprobleme',
        'Variation der Konstanten',
        'DGL 2. Ordnung',
        'Alles gemischt',
      ]),
    },
    {
      id: 'eigenvalues',
      title: 'Eigenwerte',
      symbol: '\\lambda',
      color: 'pink',
      curve: 'beats',
      completedLessons: 0,
      lessons: lessons('eigenvalues', [
        'Determinanten',
        'Eigenwerte',
        'Eigenvektoren',
        'Diagonalisieren',
        'Alles gemischt',
      ]),
    },
  ]
}
